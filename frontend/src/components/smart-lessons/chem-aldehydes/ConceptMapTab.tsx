'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Network,
  GitFork,
  Sigma,
  Zap,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowRight,
  Atom,
  PlusCircle,
  FlaskConical,
  Scale,
  Hammer,
  Link2,
  RotateCcw,
} from 'lucide-react';
import {
  CONCEPT_MODULES,
  MASTER_FORMULAS,
  CONCEPT_BRIDGES,
  MICRO_CHALLENGES,
  type ConceptMapModule,
} from './ConceptMapData';
import {
  InlineMath,
  MathExpression,
  CarbonylPrepAndAdductVisualizer,
  CarbonylDiagnosticsAndAldolVisualizer,
  CarboxylicPrepAndAcidityVisualizer,
  CarboxylicReactionsAndHVZVisualizer,
} from './ConceptMapVisuals';
import { EducationalConceptTree } from './EducationalConceptTree';
import { ChapterFlowCanvas } from './flow/ChapterFlowCanvas';

interface ConceptMapTabProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
  onBackToRead?: () => void;
}

const ICON_MAP: Record<
  ConceptMapModule['iconName'],
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  atom: Atom,
  plus: PlusCircle,
  flask: FlaskConical,
  sparkles: Sparkles,
  scale: Scale,
  hammer: Hammer,
};

export function ConceptMapTab({
  onSelectConcept,
  onSelectTab,
  onBackToRead,
}: ConceptMapTabProps) {
  const [viewMode, setViewMode] = useState<'roadmap' | 'flow'>('roadmap');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('m1');
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [formulaCategory, setFormulaCategory] = useState<string>('ALL');
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeModule = useMemo(
    () => CONCEPT_MODULES.find((m) => m.id === selectedModuleId) || CONCEPT_MODULES[0],
    [selectedModuleId]
  );

  const toggleMastered = (moduleId: string) => {
    setMasteredIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const formulaCategories = useMemo(
    () => ['ALL', ...Array.from(new Set(MASTER_FORMULAS.map((f) => f.category)))],
    []
  );

  const filteredFormulas = useMemo(
    () =>
      formulaCategory === 'ALL'
        ? MASTER_FORMULAS
        : MASTER_FORMULAS.filter((f) => f.category === formulaCategory),
    [formulaCategory]
  );

  const quizScore = useMemo(
    () =>
      MICRO_CHALLENGES.reduce(
        (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      ),
    [quizAnswers]
  );

  const renderActiveVisualizer = (key: ConceptMapModule['visualizerKey']) => {
    switch (key) {
      case 'CarbonylPrepAndAdductVisualizer':
        return <CarbonylPrepAndAdductVisualizer />;
      case 'CarbonylDiagnosticsAndAldolVisualizer':
        return <CarbonylDiagnosticsAndAldolVisualizer />;
      case 'CarboxylicPrepAndAcidityVisualizer':
        return <CarboxylicPrepAndAcidityVisualizer />;
      case 'CarboxylicReactionsAndHVZVisualizer':
        return <CarboxylicReactionsAndHVZVisualizer />;
      default:
        return <CarbonylPrepAndAdductVisualizer />;
    }
  };

  const handleOpenLesson = (conceptIndex: number) => {
    onSelectConcept?.(conceptIndex);
    onSelectTab?.('read');
  };

  const ActiveIcon = ICON_MAP[activeModule.iconName] || Atom;

  return (
    <div className="space-y-6 text-white">
      {/* Header Bar */}
      <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {(onBackToRead || onSelectTab) && (
              <button
                type="button"
                onClick={() => (onBackToRead ? onBackToRead() : onSelectTab?.('read'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Read
              </button>
            )}
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
              Chemistry Ch 17 • Carbonyls & Carboxylic Acids
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              {masteredIds.length}/{CONCEPT_MODULES.length} Mastered
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
            Aldehydes, Ketones & Carboxylic Acids — Mechanisms, Tests & pKa Map
          </h2>
          <p className="text-xs text-white/60">
            Navigate Rosenmund/Etard preparations, pH-tuned condensation, Tollens’/Fehling’s/Iodoform tests, Aldol vs Cannizzaro, carboxylic dimers, pKa shifts, and HVZ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-[#050816] border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'roadmap'
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              Roadmap Tree
            </button>
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'flow'
                  ? 'bg-purple-500/20 text-purple-200 border border-purple-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              Node Graph
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowFormulaModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-xs font-semibold text-amber-200 transition-colors cursor-pointer"
          >
            <Sigma className="w-3.5 h-3.5" />
            Formulas ({MASTER_FORMULAS.length})
          </button>

          <button
            type="button"
            onClick={() => setShowQuizModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-semibold text-emerald-200 transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Micro-Quiz ({Object.keys(quizAnswers).length}/{MICRO_CHALLENGES.length})
          </button>
        </div>
      </div>

      {/* Module Jump Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#080C1F]/90 border border-white/10">
        <span className="text-[11px] font-mono uppercase tracking-wider text-white/45 px-2">
          Modules:
        </span>
        {CONCEPT_MODULES.map((mod) => {
          const isSelected = mod.id === activeModule.id;
          const isMastered = masteredIds.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setSelectedModuleId(mod.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isSelected
                  ? 'text-white shadow-md'
                  : 'bg-[#050816] text-white/65 border-white/10 hover:border-white/30 hover:text-white'
              }`}
              style={{
                backgroundColor: isSelected ? mod.accentBg : undefined,
                borderColor: isSelected ? mod.accentHex : undefined,
              }}
            >
              <span className="font-mono text-[10px]" style={{ color: mod.accentHex }}>
                {mod.moduleNumber}
              </span>
              <span>{mod.shortTitle}</span>
              {isMastered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Primary Visual Canvas */}
      {viewMode === 'roadmap' ? (
        <EducationalConceptTree
          selectedModuleId={activeModule.id}
          onSelectModule={setSelectedModuleId}
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
          masteredIds={masteredIds}
          onToggleMastered={toggleMastered}
        />
      ) : (
        <ChapterFlowCanvas
          selectedModuleId={activeModule.id}
          onSelectModule={setSelectedModuleId}
          onSelectConcept={onSelectConcept}
          onSelectTab={onSelectTab}
        />
      )}

      {/* Selected Module Deep Inspector + Embedded Interactive Sandbox */}
      <section
        className="rounded-2xl border bg-[#080C1F] p-5 sm:p-6 space-y-6"
        style={{ borderColor: activeModule.borderColor }}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-start gap-3">
            <div
              className="p-3 rounded-2xl border shrink-0"
              style={{
                backgroundColor: activeModule.accentBg,
                borderColor: `${activeModule.accentHex}55`,
              }}
            >
              <ActiveIcon className="w-6 h-6" style={{ color: activeModule.accentHex }} />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span style={{ color: activeModule.accentHex }} className="font-bold uppercase">
                  Module {activeModule.moduleNumber}
                </span>
                <span className="text-white/35">•</span>
                <span className="text-white/65">{activeModule.streamTitle}</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/75">
                  {activeModule.difficulty}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-amber-300">
                  Weightage: {activeModule.examFrequency}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white font-heading">
                {activeModule.title}
              </h3>
              <p className="text-sm text-white/70 max-w-3xl leading-relaxed">
                {activeModule.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleMastered(activeModule.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                masteredIds.includes(activeModule.id)
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                  : 'bg-white/5 border-white/10 text-white/75 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {masteredIds.includes(activeModule.id) ? 'Mastered' : 'Mark Mastered'}
            </button>
            <button
              type="button"
              onClick={() => handleOpenLesson(activeModule.readTabConceptIndex)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: activeModule.accentBg,
                borderColor: activeModule.accentHex,
                color: '#FFFFFF',
              }}
            >
              <BookOpen className="w-4 h-4" />
              Open Detailed Lesson
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Key Formula Banner */}
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10">
          <div className="text-[11px] font-mono uppercase tracking-wider text-white/45 mb-2">
            Core Quantitative / Mechanistic Relation
          </div>
          <div className="overflow-x-auto text-cyan-200">
            <MathExpression latex={activeModule.keyFormula} display />
          </div>
        </div>

        {/* Interactive Lab Sandbox */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Interactive Concept Workbench ({activeModule.visualizerKey})
            </span>
          </div>
          {renderActiveVisualizer(activeModule.visualizerKey)}
        </div>

        {/* Sub-concepts + Pitfalls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Detailed Sub-Concepts ({activeModule.subConcepts.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeModule.subConcepts.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {sub.isHighYield && <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      {sub.title}
                    </h5>
                    {sub.readTabSection && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-white/50 shrink-0">
                        {sub.readTabSection}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">{sub.shortCue}</p>
                  {sub.formula && (
                    <div className="p-2 rounded-lg bg-black/50 border border-white/10 text-xs text-cyan-200 overflow-x-auto">
                      <InlineMath math={sub.formula} />
                    </div>
                  )}
                  {sub.keyTrap && (
                    <div className="flex items-start gap-1.5 p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-[11px] text-rose-200">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{sub.keyTrap}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/25 space-y-2.5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                High-Frequency Exam Traps
              </h4>
              <ul className="space-y-2">
                {activeModule.pitfalls.map((pitfall, idx) => (
                  <li key={idx} className="text-xs text-white/75 leading-relaxed flex gap-2">
                    <span className="text-rose-400 font-mono">•</span>
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/45 mb-1.5">
                  Builds On (Prerequisites)
                </div>
                {activeModule.prerequisites.length === 0 ? (
                  <span className="text-xs text-white/50">Chapter Entry Point</span>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {activeModule.prerequisites.map((pid) => {
                      const target = CONCEPT_MODULES.find((m) => m.id === pid);
                      if (!target) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => setSelectedModuleId(pid)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 transition-colors cursor-pointer"
                        >
                          M{target.moduleNumber}: {target.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-white/45 mb-1.5">
                  Unlocks Next
                </div>
                {activeModule.enables.length === 0 ? (
                  <span className="text-xs text-white/50">Full Chapter Synthesis</span>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {activeModule.enables.map((eid) => {
                      const target = CONCEPT_MODULES.find((m) => m.id === eid);
                      if (!target) return null;
                      return (
                        <button
                          key={eid}
                          type="button"
                          onClick={() => setSelectedModuleId(eid)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-emerald-300 transition-colors cursor-pointer"
                        >
                          M{target.moduleNumber}: {target.shortTitle} →
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Chapter Concept Bridges */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Link2 className="w-4 h-4 text-cyan-400" />
          <h3 className="text-base font-bold text-white font-heading">
            Cross-Chapter Bridges (How Carbonyl & Carboxyl Chemistry Unifies Synthesis)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CONCEPT_BRIDGES.map((bridge) => (
            <div
              key={bridge.id}
              className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-cyan-300">{bridge.sourceModule}</span>
                <span className="text-white/40">→</span>
                <span className="text-purple-300 font-semibold">{bridge.targetChapter}</span>
              </div>
              <div className="text-xs font-semibold text-white">{bridge.relationship}</div>
              <p className="text-[11px] text-white/60 leading-relaxed">{bridge.takeaway}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Master Formulas Modal */}
      {showFormulaModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#080C1F] border border-white/15 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sigma className="w-5 h-5 text-amber-300" />
                <h3 className="text-lg font-bold text-white font-heading">
                  Master Formula & Rule Sheet ({MASTER_FORMULAS.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFormulaModal(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap gap-1.5 bg-[#050816]">
              {formulaCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormulaCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    formulaCategory === cat
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="p-4 overflow-y-auto space-y-3">
              {filteredFormulas.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{f.name}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-amber-300">
                      {f.category}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/50 border border-white/10 overflow-x-auto text-cyan-200">
                    <MathExpression latex={f.latex} display />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-white/70">
                    <div>
                      <strong className="text-white/90">Variables:</strong> {f.variables}
                    </div>
                    <div>
                      <strong className="text-white/90">Conditions:</strong> {f.conditions}
                    </div>
                  </div>
                  <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1.5 rounded-lg">
                    <strong>Trap:</strong> {f.trap}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Micro-Quiz Modal */}
      {showQuizModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#080C1F] border border-white/15 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-300" />
                <h3 className="text-lg font-bold text-white font-heading">
                  Quick Concept Check • Score: {quizScore}/{MICRO_CHALLENGES.length}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/70"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setShowQuizModal(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              {MICRO_CHALLENGES.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-cyan-300">{q.topicTag}</span>
                      <span className="text-white/40">Q{qIdx + 1}</span>
                    </div>
                    <p className="text-sm font-semibold text-white leading-relaxed">{q.question}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        const isRightOpt = q.correctIndex === oIdx;
                        let styleClass =
                          'bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/10';
                        if (isAnswered) {
                          if (isRightOpt) {
                            styleClass =
                              'bg-emerald-500/20 border-emerald-400/60 text-emerald-200';
                          } else if (isPicked) {
                            styleClass = 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                          } else {
                            styleClass = 'bg-white/[0.02] border-white/5 text-white/45';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${styleClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <div
                        className={`p-3 rounded-lg border text-xs leading-relaxed ${
                          isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        }`}
                      >
                        <strong>{isCorrect ? 'Correct! ' : 'Review: '}</strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConceptMapTab;
