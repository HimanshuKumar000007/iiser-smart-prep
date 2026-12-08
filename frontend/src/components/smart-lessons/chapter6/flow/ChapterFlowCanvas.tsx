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
  Compass,
  Zap,
  HelpCircle,
  X,
  ArrowRight,
  BookOpen,
  AlertTriangle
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
    <div className="px-5 py-3 rounded-2xl bg-[#141824] border-2 border-amber-500/50 shadow-md text-center min-w-[240px] select-none">
      <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold mb-0.5">
        Physics Chapter 06 · IISER IAT
      </div>
      <h3 className="font-bold text-sm text-white font-heading">
        System of Particles &amp; Rotational Motion
      </h3>
      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
        COM · Vector Products · Angular Kinematics · Torque · Inertia · Angular Momentum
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

  // Generate Nodes for 11 modules arranged in 3 streams
  const nodes = useMemo<Node[]>(() => {
    const list: Node[] = [];

    // 1. Chapter Root
    list.push({
      id: 'chapter-root',
      type: 'chapterRoot',
      position: { x: 500, y: 10 },
      data: {},
      draggable: false
    });

    // 2. Stream Nodes
    list.push({
      id: 'stream-a',
      type: 'streamNode',
      position: { x: 260, y: 90 },
      data: {
        title: 'Stream A: Centre of Mass & Vector Products (M1 - M4)',
        color: 'cyan',
        accentHex: '#38BDF8'
      },
      draggable: false
    });

    list.push({
      id: 'stream-b',
      type: 'streamNode',
      position: { x: 740, y: 90 },
      data: {
        title: 'Stream B: Angular Kinematics & Equilibrium (M5 - M7)',
        color: 'amber',
        accentHex: '#F59E0B'
      },
      draggable: false
    });

    list.push({
      id: 'stream-c',
      type: 'streamNode',
      position: { x: 500, y: 580 },
      data: {
        title: 'Stream C: Moment of Inertia, Dynamics & Angular Momentum (M8 - M11)',
        color: 'violet',
        accentHex: '#A78BFA'
      },
      draggable: false
    });

    // Positions for Stream A Modules: M1 to M4
    const streamAX = [30, 260, 490, 720];

    // Positions for Stream B Modules: M5 to M7
    const streamBX = [80, 410, 740];

    // Positions for Stream C Modules: M8 to M11
    const streamCX = [30, 260, 490, 720];

    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;
      let x = 0;
      let rootY = 0;

      if (mod.moduleIndex < 4) {
        // Stream A: M1 - M4
        x = streamAX[mod.moduleIndex];
        rootY = 170;
      } else if (mod.moduleIndex < 7) {
        // Stream B: M5 - M7
        x = streamBX[mod.moduleIndex - 4];
        rootY = 660;
      } else {
        // Stream C: M8 - M11
        x = streamCX[mod.moduleIndex - 7];
        rootY = 1140;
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
      style: { stroke: '#38BDF8', strokeWidth: 2 }
    });

    list.push({
      id: 'e-root-b',
      source: 'chapter-root',
      target: 'stream-b',
      type: 'organic',
      style: { stroke: '#F59E0B', strokeWidth: 2 }
    });

    list.push({
      id: 'e-root-c',
      source: 'chapter-root',
      target: 'stream-c',
      type: 'organic',
      style: { stroke: '#A78BFA', strokeWidth: 2 }
    });

    // Stream to Modules
    CONCEPT_MODULES.forEach((mod) => {
      let streamId = 'stream-a';
      if (mod.moduleIndex >= 4 && mod.moduleIndex < 7) streamId = 'stream-b';
      else if (mod.moduleIndex >= 7) streamId = 'stream-c';

      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;

      list.push({
        id: `e-${streamId}-mod-${mod.id}`,
        source: streamId,
        target: `mod-${mod.id}`,
        type: 'organic',
        style: { stroke: `${colors.accentHex}88`, strokeWidth: 1.5 }
      });

      // Module to its Concepts
      mod.concepts.forEach((c) => {
        list.push({
          id: `e-mod-${mod.id}-${c.id}`,
          source: `mod-${mod.id}`,
          target: c.id,
          type: 'organic',
          style: { stroke: '#475569', strokeWidth: 1 }
        });
      });
    });

    // Inter-module propositions
    CONCEPT_MODULES.forEach((mod) => {
      if (mod.outgoingProposition) {
        list.push({
          id: `e-prop-${mod.id}-${mod.outgoingProposition.targetModuleId}`,
          source: `mod-${mod.id}`,
          target: `mod-${mod.outgoingProposition.targetModuleId}`,
          type: 'organic',
          label: mod.outgoingProposition.label,
          labelStyle: { fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' },
          labelBgStyle: { fill: '#0B0D14', fillOpacity: 0.9 },
          style: { stroke: '#F59E0B', strokeWidth: 1.5, strokeDasharray: '4 4' }
        });
      }
    });

    // Cross-concept links
    CROSS_LINKS.forEach((lnk) => {
      list.push({
        id: `e-cross-${lnk.id}`,
        source: lnk.sourceId,
        target: lnk.targetId,
        type: 'organic',
        label: lnk.label,
        labelStyle: { fill: '#38BDF8', fontSize: 9, fontFamily: 'monospace' },
        labelBgStyle: { fill: '#0B0D14', fillOpacity: 0.8 },
        style: { stroke: '#38BDF8', strokeWidth: 1.5, strokeDasharray: '3 3' }
      });
    });

    return list;
  }, []);

  const nodeTypes = useMemo(
    () => ({
      chapterRoot: FlowChapterRootNode,
      streamNode: FlowStreamNode,
      moduleRootNode: FlowModuleRootNode,
      conceptNode: FlowConceptNode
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
    } else if (node.type === 'moduleRootNode') {
      const modId = node.id.replace('mod-', '');
      const mod = CONCEPT_MODULES.find(m => m.id === modId);
      if (mod) {
        onSelectConceptIndex?.(mod.moduleIndex);
      }
    }
  };

  return (
    <div className="relative w-full h-[640px] sm:h-[760px] rounded-2xl bg-[#090C15] border border-white/[0.08] overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.15}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#1E2536" />
        <Controls
          className="!bg-[#141824] !border !border-white/[0.1] !rounded-xl !overflow-hidden [&>button]:!bg-[#141824] [&>button]:!border-b [&>button]:!border-white/[0.08] [&>button]:!text-slate-300 [&>button:hover]:!bg-white/10"
        />
        <MiniMap
          nodeColor={(n) => {
            if (n.type === 'chapterRoot') return '#F59E0B';
            if (n.type === 'streamNode') return '#38BDF8';
            if (n.type === 'moduleRootNode') return '#A78BFA';
            return '#334155';
          }}
          maskColor="rgba(11, 13, 20, 0.85)"
          className="!bg-[#0B0D14] !border !border-white/[0.08] !rounded-xl"
        />
      </ReactFlow>

      {/* Top Floating Controls */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 p-1 rounded-xl bg-[#121622]/90 backdrop-blur-md border border-white/[0.1] text-xs">
        <button
          onClick={() => setMode('explore')}
          className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
            mode === 'explore' ? 'bg-[#1E2536] text-white border border-white/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5 text-sky-400" />
          <span>Explore</span>
        </button>
        <button
          onClick={() => setMode('quick')}
          className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
            mode === 'quick' ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Quick Revise</span>
        </button>
        <button
          onClick={() => setMode('recall')}
          className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
            mode === 'recall' ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>Recall</span>
        </button>
      </div>

      {/* Bottom Concept Detail Drawer */}
      {activeData && (
        <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:max-w-md z-10 p-4 rounded-2xl bg-[#121622]/95 backdrop-blur-md border border-white/[0.12] shadow-2xl space-y-3 font-heading animate-in fade-in duration-150">
          <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-2.5">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block">
                {activeData.module.shortTitle} · {activeData.concept.code}
              </span>
              <h4 className="font-bold text-sm text-white">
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

          <p className="text-xs text-slate-300 leading-relaxed">
            {activeData.concept.detail.keyIdea}
          </p>

          {renderedFormula && (
            <div className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.08] overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-mono text-slate-400 block mb-0.5">
                {activeData.concept.detail.formulaLabel || 'Key Formula'}:
              </span>
              <div
                className="text-sky-300 text-xs sm:text-sm text-center py-0.5"
                dangerouslySetInnerHTML={{ __html: renderedFormula }}
              />
            </div>
          )}

          {activeData.concept.detail.examTrap && (
            <div className="p-2.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500 text-xs text-amber-200 flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300">Exam Trap: </strong>
                {activeData.concept.detail.examTrap}
              </span>
            </div>
          )}

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
            {!isAnswerRevealed ? (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-medium transition-colors"
              >
                Reveal Recall Check
              </button>
            ) : (
              <div className="text-xs text-emerald-300 leading-snug">
                <strong className="font-mono">Answer: </strong>
                {activeData.concept.detail.recallAnswer}
              </div>
            )}

            <button
              onClick={() => {
                onSelectConceptIndex?.(activeData.module.moduleIndex);
                onSelectTab?.('read');
              }}
              className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-medium transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
