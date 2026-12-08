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
import {
  InteractiveDriftVelocityVisualizer,
  TemperatureDependenceVisualizer,
  CellEmfInternalResistanceVisualizer,
  InteractiveKirchhoffLoopSimulator,
  InteractiveWheatstoneBridgeSimulator
} from '../ConceptMapVisuals';

interface ChapterFlowCanvasProps {
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  onSelectTab?: (tab: string) => void;
  onSelectConceptIndex?: (index: number) => void;
  mode: 'explore' | 'quick' | 'recall';
  setMode: (mode: 'explore' | 'quick' | 'recall') => void;
}

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  cyan: { accentHex: '#06B6D4', accentBg: 'bg-cyan-500/10', text: 'text-cyan-300', ring: 'border-cyan-500/40' },
  violet: { accentHex: '#A855F7', accentBg: 'bg-purple-500/10', text: 'text-purple-300', ring: 'border-purple-500/40' },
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
    <div className="px-5 py-3 rounded-2xl bg-[#141824] border-2 border-amber-500/50 shadow-md text-center min-w-[300px] select-none">
      <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold mb-0.5">
        Physics Chapter 17 · IISER IAT
      </div>
      <h3 className="font-bold text-sm text-white font-heading">
        Current Electricity
      </h3>
      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
        Electric Current · Electron Drift · Ohm’s Law · Resistivity · Joule Power · Cells & EMF · Kirchhoff’s Rules · Wheatstone Bridge
      </p>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-amber-400 !border-none"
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
  }, [activeData?.concept.detail.formula]);

  // Node Types registration
  const nodeTypes = useMemo(
    () => ({
      conceptNode: FlowConceptNode,
      moduleRootNode: FlowModuleRootNode,
      streamNode: FlowStreamNode,
      chapterRootNode: FlowChapterRootNode
    }),
    []
  );

  // Edge Types registration
  const edgeTypes = useMemo(
    () => ({
      organic: OrganicCurvedEdge
    }),
    []
  );

  // Nodes computation
  const nodes = useMemo<Node[]>(() => {
    const list: Node[] = [];

    // Master Chapter Root Node
    list.push({
      id: 'chapter-root',
      type: 'chapterRootNode',
      position: { x: 740, y: 10 },
      data: {},
      draggable: false
    });

    // Stream Nodes
    list.push({
      id: 'stream-a',
      type: 'streamNode',
      position: { x: 420, y: 95 },
      data: {
        title: 'Stream A: Microscopic Transport, Conduction Physics & Ohm’s Regimes (M1 - M7)',
        color: 'amber',
        accentHex: '#F59E0B'
      },
      draggable: false
    });

    list.push({
      id: 'stream-b',
      type: 'streamNode',
      position: { x: 550, y: 590 },
      data: {
        title: 'Stream B: Macroscopic Energy, Cells, Circuit Networks & Bridge Theorems (M8 - M12)',
        color: 'emerald',
        accentHex: '#10B981'
      },
      draggable: false
    });

    // Positions for Stream A Modules: M1 to M7 (7 modules, spaced by 260px)
    const streamAX = [30, 290, 550, 810, 1070, 1330, 1590];

    // Positions for Stream B Modules: M8 to M12 (5 modules, spaced by 260px)
    const streamBX = [160, 420, 680, 940, 1200];

    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.amber;
      let x = 0;
      let rootY = 0;

      if (mod.moduleIndex < 7) {
        // Stream A: M1 - M7
        x = streamAX[mod.moduleIndex];
        rootY = 170;
      } else {
        // Stream B: M8 - M12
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
      style: { stroke: '#F59E0B', strokeWidth: 2 }
    });

    list.push({
      id: 'e-root-b',
      source: 'chapter-root',
      target: 'stream-b',
      type: 'organic',
      style: { stroke: '#10B981', strokeWidth: 2 }
    });

    // Stream A to Modules M1 - M7
    for (let i = 1; i <= 7; i++) {
      list.push({
        id: `e-sa-m${i}`,
        source: 'stream-a',
        target: `mod-m${i}`,
        type: 'organic',
        style: { stroke: '#F59E0B', strokeWidth: 1.5, strokeOpacity: 0.6 }
      });
    }

    // Stream B to Modules M8 - M12
    for (let i = 8; i <= 12; i++) {
      list.push({
        id: `e-sb-m${i}`,
        source: 'stream-b',
        target: `mod-m${i}`,
        type: 'organic',
        style: { stroke: '#10B981', strokeWidth: 1.5, strokeOpacity: 0.6 }
      });
    }

    // Module Root to Subconcepts
    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.amber;
      mod.concepts.forEach((concept, cIdx) => {
        const sourceId = cIdx === 0 ? `mod-${mod.id}` : mod.concepts[cIdx - 1].id;
        list.push({
          id: `e-${sourceId}-${concept.id}`,
          source: sourceId,
          target: concept.id,
          type: 'organic',
          style: { stroke: colors.accentHex, strokeWidth: 1.25, strokeOpacity: 0.6 }
        });
      });

      // Outgoing proposition edge to next module if defined
      if (mod.outgoingProposition) {
        list.push({
          id: `prop-${mod.id}-${mod.outgoingProposition.targetModuleId}`,
          source: `mod-${mod.id}`,
          target: `mod-${mod.outgoingProposition.targetModuleId}`,
          type: 'organic',
          animated: true,
          style: { stroke: '#64748B', strokeWidth: 1.5, strokeDasharray: '4,4' }
        });
      }
    });

    return list;
  }, []);

  const onNodeClick: NodeMouseHandler = (_, node) => {
    if (node.type === 'conceptNode') {
      onSelectConcept(node.id === selectedConceptId ? null : node.id);
    }
  };

  return (
    <div className="relative w-full h-[620px] rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden select-none">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.25}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#334155" />
        <Controls
          showInteractive={false}
          className="!bg-[#0E111A] !border-white/10 !rounded-xl overflow-hidden [&>button]:!bg-[#0E111A] [&>button]:!border-white/10 [&>button]:!text-slate-300"
        />
        <MiniMap
          nodeStrokeColor="#06B6D4"
          nodeColor="#1E293B"
          maskColor="rgba(5, 8, 22, 0.75)"
          className="!bg-[#0A0D18] !border !border-white/10 !rounded-xl"
        />
      </ReactFlow>

      {/* Floating Canvas Mode Filter Switcher */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 p-1 rounded-xl bg-[#0E111A]/90 backdrop-blur-md border border-white/10 shadow-lg text-xs font-mono">
        <button
          onClick={() => setMode('explore')}
          className={`px-3 py-1 rounded-lg transition ${
            mode === 'explore'
              ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Explore All
        </button>
        <button
          onClick={() => setMode('quick')}
          className={`px-3 py-1 rounded-lg transition ${
            mode === 'quick'
              ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          ★ High-Yield Only
        </button>
        <button
          onClick={() => setMode('recall')}
          className={`px-3 py-1 rounded-lg transition ${
            mode === 'recall'
              ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Recall Test
        </button>
      </div>

      {/* Slide-out Inspector Drawer for Active Concept Node */}
      {activeData && (
        <div className="absolute top-0 right-0 bottom-0 w-full sm:w-[420px] bg-[#0A0E1A]/95 backdrop-blur-xl border-l border-white/10 z-20 p-5 overflow-y-auto space-y-4 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block font-bold">
                  Module {activeData.module.moduleNumber} · {activeData.concept.code}
                </span>
                <h3 className="text-base font-bold text-white font-heading mt-0.5">
                  {activeData.concept.title}
                </h3>
              </div>
              <button
                onClick={() => onSelectConcept(null)}
                className="p-1 rounded-lg bg-white/5 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Key Idea */}
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300 leading-relaxed font-sans">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block font-bold mb-1">
                Core Conceptual Principle
              </span>
              {activeData.concept.detail.keyIdea}
            </div>

            {/* Formula display if present */}
            {renderedFormula && (
              <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-center">
                <span className="text-[9.5px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                  {activeData.concept.detail.formulaLabel || 'Mathematical Formulation'}
                </span>
                <div
                  className="overflow-x-auto text-xs py-1"
                  dangerouslySetInnerHTML={{ __html: renderedFormula }}
                />
              </div>
            )}

            {/* Interactive Embedded Simulator if matched */}
            {activeData.concept.detail.specialType === 'interactive_drift_velocity' && (
              <InteractiveDriftVelocityVisualizer />
            )}
            {activeData.concept.detail.specialType === 'temperature_dependence' && (
              <TemperatureDependenceVisualizer />
            )}
            {activeData.concept.detail.specialType === 'cell_emf_internal_resistance' && (
              <CellEmfInternalResistanceVisualizer />
            )}
            {activeData.concept.detail.specialType === 'interactive_kirchhoff_loop' && (
              <InteractiveKirchhoffLoopSimulator />
            )}
            {activeData.concept.detail.specialType === 'interactive_wheatstone_bridge' && (
              <InteractiveWheatstoneBridgeSimulator />
            )}

            {/* Exam Trap Alert */}
            {activeData.concept.detail.examTrap && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                <div className="flex items-center gap-1.5 font-bold mb-1 text-[11px] text-amber-300">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>IAT Exam Pitfall & Trap</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  {activeData.concept.detail.examTrap}
                </p>
              </div>
            )}

            {/* Recall Question */}
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block font-bold mb-1">
                Micro-Recall Check
              </span>
              <p className="text-emerald-100 font-medium mb-2">
                {activeData.concept.detail.recallQuestion}
              </p>
              <div className="p-2 rounded bg-black/30 border border-emerald-500/20 text-[11px] text-emerald-300/90 font-mono">
                {activeData.concept.detail.recallAnswer}
              </div>
            </div>
          </div>

          {/* Deep link button to Read Tab */}
          <div className="pt-3 border-t border-white/10">
            <button
              onClick={() => {
                if (onSelectConceptIndex) {
                  onSelectConceptIndex(activeData.module.moduleIndex);
                }
                if (onSelectTab) {
                  onSelectTab('read');
                }
              }}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs font-heading flex items-center justify-center gap-2 hover:opacity-95 transition shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Deep Dive in Module {activeData.module.moduleNumber}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChapterFlowCanvas;
