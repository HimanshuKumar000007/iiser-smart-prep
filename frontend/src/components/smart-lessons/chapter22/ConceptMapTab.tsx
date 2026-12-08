'use client';

import React, { useState } from 'react';
import {
  CONCEPT_MODULES,
  MASTER_FORMULAS,
  CONCEPT_BRIDGES,
  MICRO_CHALLENGES,
  type ConceptMapModule
} from './ConceptMapData';
import {
  DisplacementCurrentVisualizer,
  TransverseEMWaveVisualizer,
  EMSpectrumInteractiveExplorer,
  InlineMath,
  MathExpression
} from './ConceptMapVisuals';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';
import { EducationalConceptTree } from './EducationalConceptTree';
import {
  Network,
  GitBranch,
  BookOpen,
  ArrowRight,
  Sparkles,
  HelpCircle,
  FileText,
  AlertTriangle,
  X,
  CheckCircle,
  Layers,
  Radio
} from 'lucide-react';

interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
}

export function ConceptMapTab({ onSelectConcept, onSelectTab }: ConceptMapTabProps) {
  const [activeView, setActiveView] = useState<'road' | 'graph'>('road');
  const [activeModuleId, setActiveModuleId] = useState<string>('m1');
  const [isFormulaModalOpen, setIsFormulaModalOpen] = useState<boolean>(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);

  const activeModule =
    CONCEPT_MODULES.find((m) => m.id === activeModuleId) || CONCEPT_MODULES[0];

  const currentQuiz = MICRO_CHALLENGES[selectedQuizIndex];

  return (
    <div className="space-y-8 w-full max-w-6xl mx-auto pb-12">
      {/* Top Controls & View Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#080C1F] border border-white/10 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-heading">
              Electromagnetic Waves Concept Architecture
            </h2>
            <p className="text-xs text-white/50">
              Interactive 3-module continuum • Roadmap tree &amp; React Flow graph
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <div className="flex items-center bg-[#050816] p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setActiveView('road')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium cursor-pointer ${
                activeView === 'road'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Roadmap</span>
            </button>
            <button
              onClick={() => setActiveView('graph')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium cursor-pointer ${
                activeView === 'graph'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Flow Graph</span>
            </button>
          </div>

          <button
            onClick={() => setIsFormulaModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 hover:text-white hover:bg-white/10 transition cursor-pointer"
            title="Open Formula Vault"
          >
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden md:inline">Formulas</span>
          </button>
          <button
            onClick={() => {
              setSelectedOption(null);
              setIsAnswerRevealed(false);
              setIsQuizModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
            title="Test Knowledge"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Micro-Quiz</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Display Area */}
      {activeView === 'graph' ? (
        <ChapterFlowCanvas
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
        />
      ) : (
        <EducationalConceptTree
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
        />
      )}

      {/* Module Quick Jump Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-white/50 px-1">
          <span className="font-mono uppercase tracking-wider font-bold">
            Interactive Module Deep Dive (3 Pillars)
          </span>
          <span>Click to inspect &amp; simulate</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONCEPT_MODULES.map((m) => {
            const isSelected = activeModuleId === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModuleId(m.id)}
                className={`p-3 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#0E1526] border-purple-400/80 shadow-md shadow-purple-950/40 ring-1 ring-purple-400/50'
                    : 'bg-[#080C1F] border-white/10 hover:border-white/20 hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-mono font-bold px-2 py-0.5 rounded border"
                    style={{
                      color: m.accentHex,
                      backgroundColor: m.accentBg,
                      borderColor: m.borderColor
                    }}
                  >
                    MOD {m.moduleNumber}
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-white truncate block">
                      {m.shortTitle}
                    </span>
                    <span className="text-[10px] text-white/40 block">
                      {m.subConcepts.length} subconcepts
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-purple-400/80 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                  {m.examFrequency}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Module Focused Card & Simulator */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-mono font-bold px-2.5 py-0.5 rounded border"
                style={{
                  color: activeModule.accentHex,
                  backgroundColor: activeModule.accentBg,
                  borderColor: activeModule.borderColor
                }}
              >
                MODULE {activeModule.moduleNumber}
              </span>
              <span className="text-xs font-mono text-purple-400/80 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                {activeModule.examFrequency} Exam Yield
              </span>
              <span className="text-xs font-mono text-white/40">
                {activeModule.difficulty}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white font-heading">
              {activeModule.title}
            </h3>
            <p className="text-xs text-white/60 max-w-2xl">
              {activeModule.description}
            </p>
          </div>

          <button
            onClick={() => {
              if (onSelectConcept) onSelectConcept(activeModule.readTabConceptIndex);
              if (onSelectTab) onSelectTab('read');
            }}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-md shadow-purple-900/30 transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>Study in Read Tab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Dynamic Simulator based on visualizerKey */}
        <div>
          <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider block mb-2">
            Interactive EM Waves Physics Simulator
          </span>
          {activeModule.visualizerKey === 'DisplacementCurrentVisualizer' && <DisplacementCurrentVisualizer />}
          {activeModule.visualizerKey === 'TransverseEMWaveVisualizer' && <TransverseEMWaveVisualizer />}
          {activeModule.visualizerKey === 'EMSpectrumInteractiveExplorer' && <EMSpectrumInteractiveExplorer />}
        </div>

        {/* Mathematical Formalism & Traps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
            <span className="text-[11px] font-mono uppercase text-white/40 block">
              Governing Equation &amp; Relations
            </span>
            <div className="text-purple-300 font-mono text-sm py-1">
              <InlineMath math={activeModule.keyFormula} />
            </div>
            <ul className="text-xs text-white/60 space-y-1 pt-1 list-disc list-inside">
              {activeModule.corePrinciples.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-rose-300 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Exam Trap &amp; Intuition Blocker</span>
            </div>
            <p className="text-rose-200/80 leading-relaxed text-[11px]">
              {activeModule.pitfalls[0]}
            </p>
            {activeModule.pitfalls[1] && (
              <p className="text-rose-200/70 leading-relaxed text-[11px] pt-1 border-t border-rose-500/15">
                {activeModule.pitfalls[1]}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Scientific Cross-Concept Bridges */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Epistemological Bridges</span>
          </div>
          <h4 className="text-base font-bold text-white font-heading">
            Cross-Chapter Theoretical Connections
          </h4>
          <p className="text-xs text-white/50">
            How Maxwell’s equations synthesize electrostatics, current circuits, wave optics, and quantum photons
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CONCEPT_BRIDGES.map((bridge) => (
            <div
              key={bridge.id}
              className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition space-y-2 text-xs"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-purple-400">
                <span>{bridge.sourceModule}</span>
                <span>⇄</span>
                <span className="text-amber-400">{bridge.targetChapter}</span>
              </div>
              <h5 className="font-bold text-slate-200">{bridge.relationship}</h5>
              <p className="text-white/50 text-[11px] leading-relaxed">
                {bridge.takeaway}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Formula Modal */}
      {isFormulaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-2xl bg-[#080C1F] border border-white/15 rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <h3 className="text-base font-bold text-white font-heading">
                  Electromagnetic Waves — Master Formulas
                </h3>
              </div>
              <button
                onClick={() => setIsFormulaModalOpen(false)}
                className="p-1 rounded-lg text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {MASTER_FORMULAS.map((f) => (
                <div
                  key={f.id}
                  className="bg-[#050816] border border-white/10 rounded-xl p-3.5 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{f.name}</span>
                    <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                      {f.category}
                    </span>
                  </div>
                  <div className="text-purple-300 font-mono text-sm py-1">
                    <InlineMath math={f.latex} />
                  </div>
                  <div className="text-white/50 text-[11px] space-y-0.5">
                    <div>
                      <strong className="text-white/70">Variables:</strong> {f.variables}
                    </div>
                    <div>
                      <strong className="text-white/70">Conditions:</strong> {f.conditions}
                    </div>
                    <div className="text-rose-300/80 pt-0.5">
                      <strong>⚠️ Trap:</strong> {f.trap}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Micro-Quiz Modal */}
      {isQuizModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-xl bg-[#080C1F] border border-white/15 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white font-heading">
                  IISER Micro-Challenge ({selectedQuizIndex + 1} of {MICRO_CHALLENGES.length})
                </h3>
              </div>
              <button
                onClick={() => setIsQuizModalOpen(false)}
                className="p-1 rounded-lg text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded">
                  {currentQuiz.topicTag}
                </span>
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                {currentQuiz.question}
              </p>

              <div className="space-y-2">
                {currentQuiz.options.map((opt, idx) => {
                  let btnStyle = 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10';
                  if (selectedOption === idx) {
                    btnStyle = 'bg-purple-500/20 border-purple-500/60 text-purple-200';
                  }
                  if (isAnswerRevealed) {
                    if (idx === currentQuiz.correctIndex) {
                      btnStyle = 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200 font-semibold';
                    } else if (selectedOption === idx) {
                      btnStyle = 'bg-rose-500/20 border-rose-500/60 text-rose-200 line-through';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !isAnswerRevealed && setSelectedOption(idx)}
                      disabled={isAnswerRevealed}
                      className={`w-full p-3 rounded-xl border text-left text-xs transition cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswerRevealed && idx === currentQuiz.correctIndex && (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswerRevealed && (
                <div className="bg-[#050816] border border-emerald-500/20 rounded-xl p-3.5 text-xs text-white/70 space-y-1 animate-in fade-in duration-200">
                  <span className="font-bold text-emerald-300 block">
                    Solution &amp; Intuition:
                  </span>
                  <p className="leading-relaxed text-[11px]">{currentQuiz.explanation}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs">
              <button
                onClick={() => {
                  setSelectedOption(null);
                  setIsAnswerRevealed(false);
                  setSelectedQuizIndex((prev) => (prev > 0 ? prev - 1 : MICRO_CHALLENGES.length - 1));
                }}
                className="px-3 py-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white"
              >
                Previous
              </button>

              {!isAnswerRevealed ? (
                <button
                  onClick={() => setIsAnswerRevealed(true)}
                  disabled={selectedOption === null}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-500 transition"
                >
                  Verify Answer
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSelectedOption(null);
                    setIsAnswerRevealed(false);
                    setSelectedQuizIndex((prev) => (prev < MICRO_CHALLENGES.length - 1 ? prev + 1 : 0));
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition"
                >
                  Next Challenge →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
