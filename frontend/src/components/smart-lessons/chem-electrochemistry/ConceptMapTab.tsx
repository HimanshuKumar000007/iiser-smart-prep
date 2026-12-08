'use client';

import React, { useState, useMemo } from 'react';
import {
  CONCEPT_MODULES,
  MASTER_FORMULAS,
  CONCEPT_BRIDGES,
  MICRO_CHALLENGES,
} from './ConceptMapData';
import {
  GalvanicDaniellNernstVisualizer,
  ConductanceAndKohlrauschVisualizer,
  ElectrolysisAndFaradayVisualizer,
  BatteriesFuelCellsCorrosionVisualizer,
  MathExpression,
} from './ConceptMapVisuals';
import { EducationalConceptTree } from './EducationalConceptTree';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';
import {
  Map,
  GitBranch,
  Sparkles,
  FileText,
  HelpCircle,
  X,
  CheckCircle,
  AlertTriangle,
  Layers,
  ArrowLeft,
} from 'lucide-react';

interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
  onBackToRead?: () => void;
}

export function ConceptMapTab({
  onSelectConcept,
  onSelectTab,
  onBackToRead,
}: ConceptMapTabProps) {
  const [activeView, setActiveView] = useState<'road' | 'flow'>('road');
  const [activeModuleId, setActiveModuleId] = useState<string>('m1');
  const [isFormulaModalOpen, setIsFormulaModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  const activeModule = useMemo(
    () => CONCEPT_MODULES.find((m) => m.id === activeModuleId) || CONCEPT_MODULES[0],
    [activeModuleId]
  );

  const currentQuiz = MICRO_CHALLENGES[selectedQuizIndex] || MICRO_CHALLENGES[0];

  const handleOpenQuiz = (index = 0) => {
    setSelectedQuizIndex(index);
    setSelectedOption(null);
    setIsAnswerRevealed(false);
    setIsQuizModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-white pb-16">
      {/* Top Header Banner */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              <Map className="w-4 h-4" />
              <span>Chapter 11 • Electrochemistry</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
              Electrochemistry Concept Map &amp; Galvanic / Conductance Studio
            </h2>
            <p className="text-xs text-white/60 max-w-2xl leading-relaxed">
              Dual-mode visual architecture: master Galvanic vs Electrolytic cells, Daniell V_ext opposition, Nernst pH &amp; Gibbs/equilibrium coupling, conductivity κ vs molar Λ_m dilution, Kohlrausch’s Law, Faraday electrolysis laws, batteries, H₂–O₂ fuel cells, and iron corrosion prevention.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onBackToRead && (
              <button
                onClick={onBackToRead}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/75 hover:text-white transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Read</span>
              </button>
            )}

            <button
              onClick={() => setActiveView('road')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                activeView === 'road'
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-lg'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Roadmap Tree</span>
            </button>

            <button
              onClick={() => setActiveView('flow')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                activeView === 'flow'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-lg'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Node Graph</span>
            </button>

            <button
              onClick={() => setIsFormulaModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-bold text-amber-300 transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Formula Sheet</span>
            </button>

            <button
              onClick={() => handleOpenQuiz(0)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-xs font-bold text-purple-300 transition cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Micro-Challenges</span>
            </button>
          </div>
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
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition cursor-pointer border ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-md'
                  : 'bg-[#080C1F] text-white/50 border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: mod.accentHex }}
              />
              <span>M{mod.moduleNumber}: {mod.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Domain Simulator Container */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Electrochemistry &amp; Conductance Simulator</span>
            </span>
            <span className="text-xs text-white/40">·</span>
            <span className="text-xs text-white/60">Module {activeModule.moduleNumber} Studio</span>
          </div>
        </div>

        {activeModule.visualizerKey === 'GalvanicDaniellNernstVisualizer' && (
          <GalvanicDaniellNernstVisualizer />
        )}
        {activeModule.visualizerKey === 'ConductanceAndKohlrauschVisualizer' && (
          <ConductanceAndKohlrauschVisualizer />
        )}
        {activeModule.visualizerKey === 'ElectrolysisAndFaradayVisualizer' && (
          <ElectrolysisAndFaradayVisualizer />
        )}
        {activeModule.visualizerKey === 'BatteriesFuelCellsCorrosionVisualizer' && (
          <BatteriesFuelCellsCorrosionVisualizer />
        )}
      </div>

      {/* Main View Area */}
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

      {/* Epistemological Concept Bridges */}
      <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Cross-Chapter Chemistry &amp; Physics Bridges</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CONCEPT_BRIDGES.map((b) => (
            <div
              key={b.id}
              className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-cyan-300">
                <span>{b.sourceModule}</span>
                <span className="text-white/30">➔</span>
                <span className="text-purple-300">{b.targetChapter}</span>
              </div>
              <p className="text-white/70 text-[11px] leading-relaxed">
                {b.relationship}
              </p>
              <div className="pt-1.5 border-t border-white/5 font-mono text-[10px] text-amber-300">
                Takeaway: {b.takeaway}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Master Formulas Modal */}
      {isFormulaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#080C1F] border border-white/20 rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white font-heading">
                  Electrochemistry — Master Law &amp; Nernst / Faraday Sheet
                </h3>
              </div>
              <button
                onClick={() => setIsFormulaModalOpen(false)}
                className="p-1.5 rounded-lg text-white/50 hover:text-white bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {MASTER_FORMULAS.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-white text-sm">{f.name}</h5>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold">
                      {f.category}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/30 text-center font-mono text-amber-200 overflow-x-auto">
                    <MathExpression latex={f.latex} display={false} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-white/60">
                    <div>
                      <strong className="text-white/80">Variables:</strong> {f.variables}
                    </div>
                    <div>
                      <strong className="text-white/80">Conditions:</strong> {f.conditions}
                    </div>
                  </div>
                  <div className="p-2 rounded bg-rose-500/10 text-rose-200 text-[11px] flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-rose-300">Exam Trap:</strong> {f.trap}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Micro-Challenges Quiz Modal */}
      {isQuizModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#080C1F] border border-white/20 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="text-base font-bold text-white font-heading">
                    IISER Micro-Challenge {selectedQuizIndex + 1} of {MICRO_CHALLENGES.length}
                  </h3>
                  <span className="text-[10px] font-mono text-purple-300">
                    Topic: {currentQuiz.topicTag}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsQuizModalOpen(false)}
                className="p-1.5 rounded-lg text-white/50 hover:text-white bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-white font-medium leading-relaxed">
                {currentQuiz.question}
              </p>

              <div className="space-y-2">
                {currentQuiz.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuiz.correctIndex;

                  let btnStyle = 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10';
                  if (isAnswerRevealed) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold';
                    } else if (isSelected) {
                      btnStyle = 'bg-rose-500/20 border-rose-400 text-rose-300';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !isAnswerRevealed && setSelectedOption(idx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswerRevealed && isCorrect && (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {!isAnswerRevealed ? (
                <button
                  disabled={selectedOption === null}
                  onClick={() => setIsAnswerRevealed(true)}
                  className="w-full py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400 text-xs font-bold text-purple-300 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  Verify Answer
                </button>
              ) : (
                <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-purple-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Step-by-Step Electrochemical Reasoning</span>
                  </div>
                  <p className="text-white/80 text-[11px] leading-relaxed">
                    {currentQuiz.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <button
                  disabled={selectedQuizIndex === 0}
                  onClick={() => {
                    setSelectedQuizIndex((prev) => prev - 1);
                    setSelectedOption(null);
                    setIsAnswerRevealed(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60 hover:text-white disabled:opacity-20 cursor-pointer"
                >
                  Previous
                </button>
                <span className="text-[10px] font-mono text-white/40">
                  {selectedQuizIndex + 1} / {MICRO_CHALLENGES.length}
                </span>
                <button
                  disabled={selectedQuizIndex === MICRO_CHALLENGES.length - 1}
                  onClick={() => {
                    setSelectedQuizIndex((prev) => prev + 1);
                    setSelectedOption(null);
                    setIsAnswerRevealed(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60 hover:text-white disabled:opacity-20 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConceptMapTab;
