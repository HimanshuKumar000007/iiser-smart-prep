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
            Nuclei Theoretical Hierarchy
          </h3>
          <p className="text-xs text-white/50 mt-1">
            Traverse the physics of nuclear structure: from empirical size scaling and universal density to binding energy per nucleon, strong forces, radioactive transmutation, and fission/fusion energy.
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
                            ? 'bg-[#0A0F24] border-cyan-500/40 shadow-lg shadow-cyan-950/30'
                            : 'bg-[#050816]/70 border-white/10 hover:border-white/20'
                        }`}
                      >
                        {/* Module Row Bar (Touch target >= 52px) */}
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="w-full min-h-[52px] p-3 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer select-none"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="text-xs font-mono font-bold px-2 py-1 rounded shrink-0 border"
                              style={{
                                color: mod.accentHex,
                                backgroundColor: mod.accentBg,
                                borderColor: mod.borderColor
                              }}
                            >
                              MOD {mod.moduleNumber}
                            </span>
                            <div className="min-w-0">
                              <h5 className="text-sm font-semibold text-white truncate">
                                {mod.title}
                              </h5>
                              <span className="text-[11px] text-white/40 truncate block sm:hidden">
                                {mod.subConcepts.length} concepts • {mod.examFrequency} Yield
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="hidden sm:inline-block text-[11px] font-mono text-cyan-400/80 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {mod.examFrequency} Yield
                            </span>
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 text-white/60" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-white/40" />
                            )}
                          </div>
                        </button>

                        {/* Collapsible Content */}
                        {isExpanded && (
                          <div className="px-4 pb-4 pt-1 border-t border-white/5 space-y-4 animate-in fade-in duration-150">
                            <p className="text-xs text-white/70 leading-relaxed">
                              {mod.description}
                            </p>

                            {/* Key formula */}
                            <div className="bg-[#050816] border border-white/10 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <span className="text-[10px] font-mono uppercase text-white/40">
                                Primary Mathematical Formalism
                              </span>
                              <div className="text-cyan-300 font-mono text-xs">
                                <InlineMath math={mod.keyFormula} />
                              </div>
                            </div>

                            {/* Subconcepts Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {mod.subConcepts.map((sub) => (
                                <div
                                  key={sub.id}
                                  className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1 text-xs"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-semibold text-slate-200">
                                      {sub.title}
                                    </span>
                                    {sub.isHighYield && (
                                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                        HY
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-white/50 text-[11px]">{sub.shortCue}</p>
                                  {sub.formula && (
                                    <div className="pt-1 text-[11px] text-cyan-400 font-mono">
                                      <InlineMath math={sub.formula} />
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Core Principles */}
                            <div className="space-y-1.5 pt-1">
                              <span className="text-[11px] font-mono font-bold text-white/60 uppercase">
                                Essential Concepts
                              </span>
                              <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                                {mod.corePrinciples.map((principle, pIdx) => (
                                  <li key={pIdx}>{principle}</li>
                                ))}
                              </ul>
                            </div>

                            {/* Exam Trap */}
                            <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 flex items-start gap-2.5 text-xs text-rose-300">
                              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold block mb-0.5">Frequent Trap:</span>
                                <span className="text-rose-200/80 leading-relaxed text-[11px]">
                                  {mod.pitfalls[0]}
                                </span>
                              </div>
                            </div>

                            {/* Deep link button */}
                            <div className="pt-2 flex justify-end">
                              <button
                                onClick={() => {
                                  if (onSelectConcept) onSelectConcept(mod.readTabConceptIndex);
                                  if (onSelectTab) onSelectTab('read');
                                }}
                                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-md shadow-cyan-900/30 transition flex items-center gap-2 cursor-pointer"
                              >
                                <span>Read Full Module</span>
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
