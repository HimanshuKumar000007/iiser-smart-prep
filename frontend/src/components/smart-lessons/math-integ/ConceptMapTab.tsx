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
  RiemannSumToDefiniteIntegralVisualizer,
  FundamentalTheoremCalculusVisualizer,
  DefiniteIntegralSymmetryVisualizer,
  AreaBetweenTwoCurvesVisualizer,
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
  Compass,
  Grid
} from 'lucide-react';

interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
  onBackToRead?: () => void;
}

export function ConceptMapTab({ onSelectConcept, onSelectTab, onBackToRead }: ConceptMapTabProps) {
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
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-heading">
              Integral Calculus &amp; Area Architecture
            </h2>
            <p className="text-xs text-white/50">
              Interactive 6-module continuum · Roadmap tree &amp; React Flow graph
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          {/* View switcher toggle */}
          <div className="flex items-center bg-[#050816] p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setActiveView('road')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-medium cursor-pointer ${
                activeView === 'road'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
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
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Flow Graph</span>
            </button>
          </div>

          {/* Quick Modals */}
          <button
            onClick={() => setIsFormulaModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-semibold text-amber-300 transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Formulas</span>
          </button>

          <button
            onClick={() => {
              setSelectedOption(null);
              setIsAnswerRevealed(false);
              setIsQuizModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-xs font-semibold text-cyan-300 transition cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Challenges</span>
          </button>
        </div>
      </div>

      {/* Module Jump Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CONCEPT_MODULES.map((mod) => {
          const isActive = mod.id === activeModuleId;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModuleId(mod.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-heading transition whitespace-nowrap flex items-center gap-2 cursor-pointer border ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/50 shadow-md'
                  : 'bg-[#080C1F] text-white/60 border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: mod.accentHex }}
              />
              <span>
                M{mod.moduleNumber}: {mod.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Visualizer Container */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border"
                style={{
                  color: activeModule.accentHex,
                  backgroundColor: activeModule.accentBg,
                  borderColor: activeModule.borderColor
                }}
              >
                MODULE {activeModule.moduleNumber}
              </span>
              <span className="text-xs text-white/40 font-mono">
                {activeModule.examFrequency} Frequency · {activeModule.difficulty}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              {activeModule.title}
            </h3>
          </div>

          <button
            onClick={() => {
              if (onSelectConcept) onSelectConcept(activeModule.readTabConceptIndex);
              if (onSelectTab) onSelectTab('read');
              if (onBackToRead) onBackToRead();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition cursor-pointer self-start sm:self-auto"
          >
            <span>Open Detailed Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Dynamic Visualizer Switch */}
        <div className="pt-2">
          {activeModule.visualizerKey === 'RiemannSumToDefiniteIntegralVisualizer' && (
            <RiemannSumToDefiniteIntegralVisualizer />
          )}
          {activeModule.visualizerKey === 'FundamentalTheoremCalculusVisualizer' && (
            <FundamentalTheoremCalculusVisualizer />
          )}
          {activeModule.visualizerKey === 'DefiniteIntegralSymmetryVisualizer' && (
            <DefiniteIntegralSymmetryVisualizer />
          )}
          {activeModule.visualizerKey === 'AreaBetweenTwoCurvesVisualizer' && (
            <AreaBetweenTwoCurvesVisualizer />
          )}
        </div>
      </div>

      {/* Dual View Display: Roadmap Tree vs React Flow Canvas */}
      {activeView === 'road' ? (
        <EducationalConceptTree
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
        />
      ) : (
        <ChapterFlowCanvas
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
        />
      )}

      {/* Epistemological Cross-Chapter Bridges */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Epistemological Bridges · Inter-Chapter Connections</span>
        </div>
        <p className="text-xs text-white/50">
          Integration acts as continuous summation, connecting differential rates to total accumulated quantities across mechanics, electrodynamics, and statistics.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {CONCEPT_BRIDGES.map((bridge) => (
            <div
              key={bridge.id}
              className="p-3.5 rounded-xl bg-[#050816] border border-white/5 space-y-2 hover:border-white/15 transition"
            >
              <div className="flex items-center justify-between text-xs font-bold text-white/90">
                <span className="text-cyan-300 font-heading">
                  {bridge.sourceModule}
                </span>
                <span className="text-white/40">→</span>
                <span className="text-purple-300 font-heading">
                  {bridge.targetChapter}
                </span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                {bridge.relationship}
              </p>
              <div className="p-2 rounded bg-cyan-500/5 border border-cyan-500/10 text-[10px] text-cyan-200">
                <span className="font-bold">IISER Takeaway: </span>
                {bridge.takeaway}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FORMULA VAULT MODAL */}
      {isFormulaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl max-h-[85vh] bg-[#080C1F] border border-white/10 rounded-2xl p-6 overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white font-heading">
                  Integral Calculus &amp; Area Formulas Master Vault
                </h3>
              </div>
              <button
                onClick={() => setIsFormulaModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {MASTER_FORMULAS.map((formula) => (
                <div
                  key={formula.id}
                  className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white font-heading">
                      {formula.name}
                    </h4>
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {formula.category}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-black/50 border border-white/5 text-cyan-300 overflow-x-auto text-sm">
                    <MathExpression equation={formula.latex} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-white/60">
                    <div>
                      <span className="font-semibold text-white/80">Variables: </span>
                      {formula.variables}
                    </div>
                    <div>
                      <span className="font-semibold text-white/80">Conditions: </span>
                      {formula.conditions}
                    </div>
                  </div>

                  <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-[11px] text-red-200">
                    <span className="font-bold text-red-300">Exam Trap: </span>
                    {formula.trap}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MICRO-CHALLENGES MODAL */}
      {isQuizModalOpen && currentQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-[#080C1F] border border-white/10 rounded-2xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-heading">
                  IISER Micro-Challenge ({selectedQuizIndex + 1}/{MICRO_CHALLENGES.length})
                </h3>
              </div>
              <button
                onClick={() => setIsQuizModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Topic: {currentQuiz.topicTag}
              </div>

              <p className="text-sm font-medium text-white/90 leading-relaxed">
                {currentQuiz.question}
              </p>

              <div className="space-y-2">
                {currentQuiz.options.map((option, idx) => {
                  let optionStyle =
                    'bg-[#050816] border-white/10 text-white/80 hover:border-white/30';
                  if (selectedOption === idx) {
                    optionStyle = 'bg-cyan-500/20 border-cyan-500 text-cyan-200';
                  }
                  if (isAnswerRevealed) {
                    if (idx === currentQuiz.correctIndex) {
                      optionStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                    } else if (selectedOption === idx) {
                      optionStyle = 'bg-red-500/20 border-red-500 text-red-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !isAnswerRevealed && setSelectedOption(idx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between ${optionStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswerRevealed && idx === currentQuiz.correctIndex && (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswerRevealed && (
                <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200 leading-relaxed">
                  <span className="font-bold text-cyan-300 block mb-1">
                    IISER Conceptual Explanation:
                  </span>
                  {currentQuiz.explanation}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between">
                {!isAnswerRevealed ? (
                  <button
                    onClick={() => selectedOption !== null && setIsAnswerRevealed(true)}
                    disabled={selectedOption === null}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold text-xs font-heading transition cursor-pointer"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedOption(null);
                      setIsAnswerRevealed(false);
                      setSelectedQuizIndex(
                        (prev) => (prev + 1) % MICRO_CHALLENGES.length
                      );
                    }}
                    className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs font-heading transition cursor-pointer"
                  >
                    Next Challenge
                  </button>
                )}
                <span className="text-[11px] font-mono text-white/40">
                  Question {selectedQuizIndex + 1} of {MICRO_CHALLENGES.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
