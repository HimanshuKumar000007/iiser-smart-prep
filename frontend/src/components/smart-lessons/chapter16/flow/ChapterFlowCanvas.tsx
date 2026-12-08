'use client';

import React, { useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  type Node,
  type Edge,
  type NodeMouseHandler
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Zap,
  X,
  ArrowRight,
  BookOpen,
  AlertTriangle
} from 'lucide-react';

import {
  CONCEPT_MODULES,
  type ConceptModuleData,
  type ConceptSubNode
} from '../ConceptMapData';
import { FlowConceptNode, FlowModuleRootNode } from './CustomFlowNodes';
import { OrganicCurvedEdge } from './OrganicCurvedEdge';

interface ChapterFlowCanvasProps {
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  onSelectTab?: (tab: string) => void;
  onSelectConceptIndex?: (index: number) => void;
  mode: 'explore' | 'quick' | 'recall';
  setMode: (mode: 'explore' | 'quick' | 'recall') => void;
}

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  cyan: { accentHex: '#06B6D4', accentBg: 'bg-cyan-500/10', text: 'text-cyan-300', ring: 'border-cyan-500/40' },
  violet: { accentHex: '#A855F7', accentBg: 'bg-purple-500/10', text: 'text-purple-300', ring: 'border-purple-500/40' },
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  emerald: { accentHex: '#10B981', accentBg: 'bg-emerald-500/10', text: 'text-emerald-300', ring: 'border-emerald-500/40' },
  rose: { accentHex: '#F43F5E', accentBg: 'bg-rose-500/10', text: 'text-rose-300', ring: 'border-rose-500/40' }
};

/* ── Custom Stream Waypoint Node ─────────────────────────────────────────── */
function FlowStreamNode({ data }: { data: { title: string; color: string; accentHex: string } }) {
  return (
    <div
      className="px-3.5 py-1.5 rounded-full bg-[#121622] border border-white/[0.12] text-xs font-mono font-medium flex items-center gap-2 shadow-sm select-none"
      style={{ borderLeftColor: data.accentHex, borderLeftWidth: '3px' }}
    >
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !border-none" />
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: data.accentHex }} />
      <span className="text-slate-200">{data.title}</span>
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !border-none" />
    </div>
  );
}

/* ── Chapter Master Root Node ────────────────────────────────────────────── */
function FlowChapterRootNode() {
  return (
    <div className="px-5 py-3 rounded-2xl bg-[#141824] border-2 border-cyan-500/50 shadow-md text-center min-w-[300px] select-none">
      <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold mb-0.5">
        Physics Chapter 16 · IISER IAT
      </div>
      <h3 className="font-bold text-sm text-white font-heading">
        Electrostatic Potential and Capacitance
      </h3>
      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
        Potential · Dipoles · Equipotentials · System Energy · Conductors · Dielectrics · Capacitance · Plate Forces · Energy Density
      </p>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-cyan-400 !border-none"
      />
    </div>
  );
}

export function ChapterFlowCanvas({
  selectedConceptId,
  onSelectConcept,
  onSelectTab,
  onSelectConceptIndex,
  mode,
  setMode
}: ChapterFlowCanvasProps) {
  // Active concept details for the inspector
  const activeData = useMemo(() => {
    if (!selectedConceptId) return null;
    for (const mod of CONCEPT_MODULES) {
      const found = mod.concepts.find((c) => c.id === selectedConceptId);
      if (found) {
        return { concept: found, module: mod };
      }
    }
    return null;
  }, [selectedConceptId]);

  // KaTeX formula render
  const renderedFormula = useMemo(() => {
    if (!activeData?.concept.detail.formula) return null;
    try {
      return katex.renderToString(activeData.concept.detail.formula, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return null;
    }
  }, [activeData]);

  // Answer revealed state for active inspector
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  // Generate Nodes for 14 modules arranged in 2 streams
  const nodes = useMemo<Node[]>(() => {
    const list: Node[] = [];

    // 1. Chapter Root
    list.push({
      id: 'chapter-root',
      type: 'chapterRoot',
      position: { x: 780, y: 10 },
      data: {},
      draggable: false
    });

    // 2. Stream Nodes
    list.push({
      id: 'stream-a',
      type: 'streamNode',
      position: { x: 660, y: 90 },
      data: {
        title: 'Stream A: Electrostatic Potential, Equipotentials & Work (M1 - M7)',
        color: 'cyan',
        accentHex: '#06B6D4'
      },
      draggable: false
    });

    list.push({
      id: 'stream-b',
      type: 'streamNode',
      position: { x: 660, y: 590 },
      data: {
        title: 'Stream B: Conductors, Dielectrics & Capacitance Networks (M8 - M14)',
        color: 'emerald',
        accentHex: '#10B981'
      },
      draggable: false
    });

    // Positions for Stream A Modules: M1 to M7 (7 modules, spaced by 250px)
    const streamAX = [30, 280, 530, 780, 1030, 1280, 1530];

    // Positions for Stream B Modules: M8 to M14 (7 modules, spaced by 250px)
    const streamBX = [30, 280, 530, 780, 1030, 1280, 1530];

    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;
      let x = 0;
      let rootY = 0;

      if (mod.moduleIndex < 7) {
        // Stream A: M1 - M7
        x = streamAX[mod.moduleIndex];
        rootY = 170;
      } else {
        // Stream B: M8 - M14
        x = streamBX[mod.moduleIndex - 7];
        rootY = 670;
      }

      // Module Root Node
      list.push({
        id: `mod-${mod.id}`,
        type: 'moduleRootNode',
        position: { x, y: rootY },
        data: {
          title: mod.shortTitle || mod.title,
          moduleNumber: mod.moduleNumber,
          iconName: mod.iconName,
          accentHex: colors.accentHex,
          conceptCue: mod.conceptCue
        },
        draggable: false
      });

      // Subtopics vertically under module
      mod.concepts.forEach((concept, cIdx) => {
        const isSelected = selectedConceptId === concept.id;
        list.push({
          id: concept.id,
          type: 'conceptNode',
          position: { x: x + 5, y: rootY + 95 + cIdx * 75 },
          data: {
            id: concept.id,
            title: concept.title,
            shortCue: concept.shortCue,
            hasFormula: concept.hasFormula,
            hasTrap: concept.hasTrap,
            isHighYield: concept.detail.isHighYield,
            accentHex: colors.accentHex,
            accentBg: colors.accentBg,
            textColor: colors.text,
            borderColor: colors.ring,
            isSelected,
            mode
          },
          draggable: false
        });
      });
    });

    return list;
  }, [selectedConceptId, mode]);

  // Edges: Root -> Streams -> Modules -> Concepts
  const edges = useMemo<Edge[]>(() => {
    const list: Edge[] = [];

    // Root to Streams
    list.push({
      id: 'e-root-a',
      source: 'chapter-root',
      target: 'stream-a',
      type: 'organic',
      style: { stroke: '#06B6D4', strokeWidth: 2 }
    });

    list.push({
      id: 'e-root-b',
      source: 'chapter-root',
      target: 'stream-b',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 2 }
    });

    // Stream to Modules
    CONCEPT_MODULES.forEach((mod) => {
      const streamId = mod.moduleIndex < 7 ? 'stream-a' : 'stream-b';
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;

      list.push({
        id: `e-${streamId}-mod-${mod.id}`,
        source: streamId,
        target: `mod-${mod.id}`,
        type: 'organic',
        style: { stroke: colors.accentHex, strokeWidth: 1.5, opacity: 0.6 }
      });

      // Module to first concept
      if (mod.concepts.length > 0) {
        list.push({
          id: `e-mod-${mod.id}-${mod.concepts[0].id}`,
          source: `mod-${mod.id}`,
          target: mod.concepts[0].id,
          type: 'organic',
          style: { stroke: colors.accentHex, strokeWidth: 1.2, opacity: 0.5 }
        });
      }

      // Chain concepts vertically
      for (let i = 0; i < mod.concepts.length - 1; i++) {
        list.push({
          id: `e-${mod.concepts[i].id}-${mod.concepts[i + 1].id}`,
          source: mod.concepts[i].id,
          target: mod.concepts[i + 1].id,
          type: 'organic',
          style: { stroke: colors.accentHex, strokeWidth: 1, opacity: 0.4 }
        });
      }
    });

    // Inter-module transitions (Stream A: M1->M2->M3->M4->M5->M6->M7)
    list.push({
      id: 'e-prop-m1-m2',
      source: 'mod-m1',
      target: 'mod-m2',
      type: 'organic',
      style: { stroke: '#06B6D4', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m2-m3',
      source: 'mod-m2',
      target: 'mod-m3',
      type: 'organic',
      style: { stroke: '#06B6D4', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m3-m4',
      source: 'mod-m3',
      target: 'mod-m4',
      type: 'organic',
      style: { stroke: '#A855F7', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m4-m5',
      source: 'mod-m4',
      target: 'mod-m5',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m5-m6',
      source: 'mod-m5',
      target: 'mod-m6',
      type: 'organic',
      style: { stroke: '#06B6D4', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m6-m7',
      source: 'mod-m6',
      target: 'mod-m7',
      type: 'organic',
      style: { stroke: '#A855F7', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });

    // Bridge from Stream A (M7) to Stream B (M8)
    list.push({
      id: 'e-prop-m7-m8',
      source: 'mod-m7',
      target: 'mod-m8',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 1.8, strokeDasharray: '4,4', opacity: 0.5 }
    });

    // Inter-module transitions (Stream B: M8->M9->M10->M11->M12->M13->M14)
    list.push({
      id: 'e-prop-m8-m9',
      source: 'mod-m8',
      target: 'mod-m9',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m9-m10',
      source: 'mod-m9',
      target: 'mod-m10',
      type: 'organic',
      style: { stroke: '#A855F7', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m10-m11',
      source: 'mod-m10',
      target: 'mod-m11',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m11-m12',
      source: 'mod-m11',
      target: 'mod-m12',
      type: 'organic',
      style: { stroke: '#F59E0B', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m12-m13',
      source: 'mod-m12',
      target: 'mod-m13',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });
    list.push({
      id: 'e-prop-m13-m14',
      source: 'mod-m13',
      target: 'mod-m14',
      type: 'organic',
      style: { stroke: '#06B6D4', strokeWidth: 1.5, strokeDasharray: '4,4', opacity: 0.4 }
    });

    return list;
  }, []);

  const nodeTypes = useMemo(
    () => ({
      conceptNode: FlowConceptNode,
      moduleRootNode: FlowModuleRootNode,
      streamNode: FlowStreamNode,
      chapterRoot: FlowChapterRootNode
    }),
    []
  );

  const edgeTypes = useMemo(
    () => ({
      organic: OrganicCurvedEdge
    }),
    []
  );

  const onNodeClick: NodeMouseHandler = (_, node) => {
    if (node.type === 'conceptNode') {
      onSelectConcept(node.id === selectedConceptId ? null : node.id);
      setIsAnswerRevealed(false);
    }
  };

  return (
    <div className="relative w-full h-[620px] rounded-2xl bg-[#080B12] border border-white/[0.08] overflow-hidden select-none font-heading shadow-inner">
      {/* Top Floating Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10131C]/90 backdrop-blur-md border border-white/10 text-xs text-slate-300 pointer-events-auto shadow-md">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-semibold text-white">Graph View:</span>
          <span className="text-slate-400 text-[11px]">14 Modules · 2 Streams · Drag to pan</span>
        </div>

        <div className="flex items-center gap-1 bg-[#10131C]/90 backdrop-blur-md p-1 rounded-xl border border-white/10 pointer-events-auto shadow-md">
          <button
            onClick={() => setMode('explore')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              mode === 'explore'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Explore
          </button>
          <button
            onClick={() => setMode('quick')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              mode === 'quick'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            High Yield
          </button>
          <button
            onClick={() => setMode('recall')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              mode === 'recall'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Active Recall
          </button>
        </div>
      </div>

      {/* React Flow Core */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.22}
        maxZoom={1.6}
        className="touch-pan-y"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#ffffff10" />
        <Controls className="!bg-[#121622] !border-white/10 !rounded-xl overflow-hidden [&>button]:!bg-[#121622] [&>button]:!border-white/10 [&>button]:!text-slate-300 hover:[&>button]:!text-white" />
        <MiniMap
          nodeColor={(n) => {
            if (n.type === 'chapterRoot') return '#06B6D4';
            if (n.type === 'streamNode') return '#10B981';
            if (n.type === 'moduleRootNode') return '#38BDF8';
            return '#1E293B';
          }}
          maskColor="rgba(8, 11, 18, 0.75)"
          className="!bg-[#0D1019] !border-white/10 !rounded-xl !bottom-3 !right-3"
          style={{ width: 120, height: 80 }}
        />
      </ReactFlow>

      {/* Concept Detail Drawer (when a concept node is selected) */}
      {activeData && (
        <div className="absolute top-16 right-3 bottom-3 w-80 sm:w-96 rounded-2xl bg-[#10131C]/95 backdrop-blur-xl border border-white/15 p-4 overflow-y-auto space-y-3 shadow-2xl z-20 animate-in slide-in-from-right-4 duration-150">
          <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2.5">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300">
                  {activeData.concept.code}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Module {activeData.module.moduleNumber}
                </span>
              </div>
              <h4 className="font-bold text-sm text-white mt-1 leading-snug">
                {activeData.concept.title}
              </h4>
            </div>
            <button
              onClick={() => onSelectConcept(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {activeData.concept.detail.keyIdea}
          </p>

          {/* Rendered KaTeX Formula */}
          {renderedFormula && (
            <div className="p-3 rounded-xl bg-[#0B0D14] border border-white/10 space-y-1">
              <span className="text-[10px] font-mono text-slate-400 block">
                {activeData.concept.detail.formulaLabel || 'Key Equation'}:
              </span>
              <div
                className="overflow-x-auto text-cyan-300 font-serif text-sm py-1"
                dangerouslySetInnerHTML={{ __html: renderedFormula }}
              />
            </div>
          )}

          {/* Exam Trap Alert */}
          {activeData.concept.detail.examTrap && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="font-mono text-[10px] uppercase text-amber-400 block">
                  IISER Exam Trap Alert:
                </strong>
                <span>{activeData.concept.detail.examTrap}</span>
              </div>
            </div>
          )}

          {/* Active Recall Card */}
          <div className="p-3 rounded-xl bg-[#141824] border border-white/10 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
              Active Recall Check
            </span>
            <p className="text-xs text-slate-200 font-medium">
              {activeData.concept.detail.recallQuestion}
            </p>
            {isAnswerRevealed ? (
              <p className="text-xs text-slate-300 bg-[#0B0D14] p-2 rounded-lg border border-white/5 leading-relaxed">
                {activeData.concept.detail.recallAnswer}
              </p>
            ) : (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="w-full py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold hover:bg-emerald-500/25 transition-colors cursor-pointer"
              >
                Reveal Model Answer
              </button>
            )}
          </div>

          {/* Detailed Read Deep Link */}
          {onSelectTab && onSelectConceptIndex && (
            <button
              onClick={() => {
                onSelectConceptIndex(activeData.module.moduleIndex);
                onSelectTab('read');
              }}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 text-xs font-bold font-heading flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Study Module {activeData.module.moduleNumber} in Detailed Read</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ChapterFlowCanvas;
