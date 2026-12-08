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
  MoveRight,
  Compass,
  Zap,
  HelpCircle,
  X,
  ArrowRight,
  BookOpen,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

import {
  CONCEPT_MODULES,
  CROSS_LINKS,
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
  cyan: { accentHex: '#38BDF8', accentBg: 'bg-sky-500/10', text: 'text-sky-300', ring: 'border-sky-500/40' },
  violet: { accentHex: '#A78BFA', accentBg: 'bg-violet-500/10', text: 'text-violet-300', ring: 'border-violet-500/40' },
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  emerald: { accentHex: '#34D399', accentBg: 'bg-emerald-500/10', text: 'text-emerald-300', ring: 'border-emerald-500/40' },
  rose: { accentHex: '#FB7185', accentBg: 'bg-rose-500/10', text: 'text-rose-300', ring: 'border-rose-500/40' }
};

/* ── Custom Stream Waypoint Node ──────────────────────────────────────────── */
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

/* ── Chapter Master Root Node ─────────────────────────────────────────────── */
function FlowChapterRootNode() {
  return (
    <div className="px-5 py-3 rounded-2xl bg-[#141824] border-2 border-amber-500/50 shadow-md text-center min-w-[220px] select-none">
      <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold mb-0.5">
        Physics Chapter 03 · IISER IAT
      </div>
      <h3 className="font-bold text-sm text-white font-heading">
        Motion in a Plane
      </h3>
      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
        Vectors · 2D Kinematics · Projectiles · Circular Motion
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
      const found = mod.concepts.find(c => c.id === selectedConceptId);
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

  // Generate Nodes for 9 modules arranged in 2 streams
  const nodes = useMemo<Node[]>(() => {
    const list: Node[] = [];

    // 1. Chapter Root
    list.push({
      id: 'chapter-root',
      type: 'chapterRoot',
      position: { x: 580, y: 10 },
      data: {},
      draggable: false
    });

    // 2. Stream Nodes
    list.push({
      id: 'stream-a',
      type: 'streamNode',
      position: { x: 380, y: 90 },
      data: {
        title: 'Stream A: Vector Foundations & Operations (M1 - M5)',
        color: 'cyan',
        accentHex: '#38BDF8'
      },
      draggable: false
    });

    list.push({
      id: 'stream-b',
      type: 'streamNode',
      position: { x: 860, y: 90 },
      data: {
        title: 'Stream B: Planar Kinematics & Orbital Dynamics (M6 - M9)',
        color: 'amber',
        accentHex: '#F59E0B'
      },
      draggable: false
    });

    // Stream A Modules: M1 to M5 at y: 170
    // x spacing: 20, 240, 460, 680, 900
    const streamAX = [20, 240, 460, 680, 900];

    // Stream B Modules: M6 to M9 at y: 680
    // x spacing: 80, 340, 600, 860
    const streamBX = [80, 340, 600, 860];

    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;
      const isStreamA = mod.moduleIndex < 5;
      const x = isStreamA ? streamAX[mod.moduleIndex] : streamBX[mod.moduleIndex - 5];
      const rootY = isStreamA ? 170 : 660;

      // Module Root Node
      list.push({
        id: `mod-${mod.id}`,
        type: 'moduleRootNode',
        position: { x, y: rootY },
        data: {
          title: mod.shortTitle || mod.title,
          moduleNumber: `0${mod.moduleNumber}`,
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
          position: { x: x + 15, y: rootY + 90 + cIdx * 76 },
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

  // Generate Edges
  const edges = useMemo<Edge[]>(() => {
    const list: Edge[] = [];

    // Root to Streams
    list.push({
      id: 'edge-root-streamA',
      source: 'chapter-root',
      target: 'stream-a',
      type: 'organicCurved',
      style: { stroke: '#475569', strokeWidth: 1.5, strokeDasharray: '4 4' },
      data: { curvature: 0.4 }
    });

    list.push({
      id: 'edge-root-streamB',
      source: 'chapter-root',
      target: 'stream-b',
      type: 'organicCurved',
      style: { stroke: '#475569', strokeWidth: 1.5, strokeDasharray: '4 4' },
      data: { curvature: 0.4 }
    });

    // Stream A to M1-M5
    for (let i = 1; i <= 5; i++) {
      list.push({
        id: `edge-streamA-m${i}`,
        source: 'stream-a',
        target: `mod-m${i}`,
        type: 'organicCurved',
        style: { stroke: '#38BDF8', strokeWidth: 1.2 },
        data: { curvature: 0.3 }
      });
    }

    // Stream B to M6-M9
    for (let i = 6; i <= 9; i++) {
      list.push({
        id: `edge-streamB-m${i}`,
        source: 'stream-b',
        target: `mod-m${i}`,
        type: 'organicCurved',
        style: { stroke: '#F59E0B', strokeWidth: 1.2 },
        data: { curvature: 0.3 }
      });
    }

    // Module to Concepts
    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;
      mod.concepts.forEach((concept) => {
        const isSelected = selectedConceptId === concept.id;
        list.push({
          id: `edge-${mod.id}-${concept.id}`,
          source: `mod-${mod.id}`,
          target: concept.id,
          type: 'organicCurved',
          style: {
            stroke: isSelected ? colors.accentHex : '#334155',
            strokeWidth: isSelected ? 2 : 1,
            opacity: isSelected ? 1 : 0.6
          },
          data: { curvature: 0.2 }
        });
      });
    });

    // Cross Links
    CROSS_LINKS.forEach((cl) => {
      list.push({
        id: `crosslink-${cl.id}`,
        source: cl.sourceId,
        target: cl.targetId,
        type: 'organicCurved',
        style: {
          stroke: '#38BDF8',
          strokeWidth: 1.5,
          strokeDasharray: '5 5'
        },
        data: { curvature: 0.6 }
      });
    });

    return list;
  }, [selectedConceptId]);

  const handleNodeClick: NodeMouseHandler = (_, node) => {
    if (node.type === 'conceptNode') {
      onSelectConcept(node.id === selectedConceptId ? null : node.id);
      setIsAnswerRevealed(false);
    }
  };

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
      organicCurved: OrganicCurvedEdge
    }),
    []
  );

  return (
    <div className="relative w-full h-[520px] sm:h-[680px] rounded-2xl bg-[#0B0D14] border border-white/[0.08] overflow-hidden">
      {/* Top Overlay Toolbar */}
      <div className="absolute top-3 left-3 right-3 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto bg-[#141824]/95 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/[0.08] text-xs shadow-sm">
          <span className="font-medium text-slate-100 flex items-center gap-1.5 text-[11px] sm:text-xs">
            <MoveRight className="w-3.5 h-3.5 text-sky-400" />
            2D Motion Graph
          </span>
          <span className="text-slate-400 text-[11px] hidden sm:inline">· Select any node to inspect</span>
        </div>

        <div className="flex items-center gap-1 pointer-events-auto bg-[#141824]/95 p-1 rounded-lg border border-white/[0.08] text-xs shadow-sm">
          <button
            onClick={() => setMode('explore')}
            className={`px-2 py-1 rounded-md transition-colors duration-150 flex items-center gap-1 text-[11px] sm:text-xs min-h-[30px] ${
              mode === 'explore' ? 'bg-[#1C2230] text-white font-medium border border-white/20' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Compass className="w-3 h-3" />
            Explore
          </button>
          <button
            onClick={() => setMode('quick')}
            className={`px-2 py-1 rounded-md transition-colors duration-150 flex items-center gap-1 text-[11px] sm:text-xs min-h-[30px] ${
              mode === 'quick' ? 'bg-amber-500/15 text-amber-200 font-medium border border-amber-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3 h-3 text-amber-400" />
            Revise
          </button>
          <button
            onClick={() => setMode('recall')}
            className={`px-2 py-1 rounded-md transition-colors duration-150 flex items-center gap-1 text-[11px] sm:text-xs min-h-[30px] ${
              mode === 'recall' ? 'bg-emerald-500/15 text-emerald-200 font-medium border border-emerald-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3 h-3 text-emerald-400" />
            Recall
          </button>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        minZoom={0.25}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.6 }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#334155" />
        <Controls
          className="!bg-[#141824] !border !border-white/[0.08] !rounded-xl !overflow-hidden shadow-lg"
          showInteractive={false}
        />
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
          className="!bg-[#0E121E] !border !border-white/[0.08] !rounded-xl overflow-hidden shadow-lg hidden sm:block"
        />
      </ReactFlow>

      {/* Floating Detailed Node Inspection Drawer */}
      {activeData && (
        <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 z-30 sm:max-w-md w-auto bg-[#121622]/95 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-150 max-h-[70%] overflow-y-auto">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 font-bold uppercase">
                  {activeData.module.shortTitle} · {activeData.concept.code}
                </span>
                {activeData.concept.detail.isHighYield && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    High Yield
                  </span>
                )}
              </div>
              <h4 className="font-semibold text-sm sm:text-base text-white">
                {activeData.concept.title}
              </h4>
            </div>
            <button
              onClick={() => onSelectConcept(null)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 pt-3 text-xs sm:text-[13px]">
            <p className="text-slate-300 leading-relaxed">
              {activeData.concept.detail.keyIdea}
            </p>

            {renderedFormula && (
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 overflow-x-auto no-scrollbar">
                <div
                  className="text-center text-slate-100"
                  dangerouslySetInnerHTML={{ __html: renderedFormula }}
                />
                {activeData.concept.detail.formulaLabel && (
                  <span className="block text-[10px] font-mono text-slate-400 text-center mt-1">
                    {activeData.concept.detail.formulaLabel}
                  </span>
                )}
              </div>
            )}

            {activeData.concept.detail.examTrap && (
              <div className="p-2.5 rounded-xl bg-amber-500/10 border-l-2 border-amber-500 text-amber-200 text-xs flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-amber-300 font-medium">Exam Trap: </strong>
                  {activeData.concept.detail.examTrap}
                </span>
              </div>
            )}

            {/* Quick Recall Self-Test */}
            <div className="p-3 rounded-xl bg-[#141824] border border-white/[0.08] space-y-2">
              <p className="text-slate-300 text-xs leading-relaxed">
                <strong className="text-white font-medium">Recall prompt: </strong>
                <span>"{activeData.concept.detail.recallQuestion}"</span>
              </p>
              {!isAnswerRevealed ? (
                <button
                  onClick={() => setIsAnswerRevealed(true)}
                  className="w-full py-1.5 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-medium text-xs flex items-center justify-center gap-1.5 min-h-[36px] transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  Tap to reveal answer
                </button>
              ) : (
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 font-medium text-xs leading-relaxed">
                  ✓ {activeData.concept.detail.recallAnswer}
                </div>
              )}
            </div>

            <div className="pt-1 flex items-center justify-between border-t border-white/[0.08]">
              <span className="text-[11px] text-slate-400 font-mono">
                Subtopic {activeData.concept.code}
              </span>
              <button
                onClick={() => {
                  onSelectConceptIndex?.(activeData.module.moduleIndex);
                  onSelectTab?.('read');
                }}
                className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium min-h-[32px]"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Study in Detailed Read <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
