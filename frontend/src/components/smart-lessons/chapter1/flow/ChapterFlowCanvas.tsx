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
import { Atom, Compass, Zap, HelpCircle, X, ArrowRight, BookOpen, AlertTriangle } from 'lucide-react';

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
  amber: { accentHex: '#F59E0B', accentBg: 'bg-amber-500/10', text: 'text-amber-300', ring: 'border-amber-500/40' },
  emerald: { accentHex: '#34D399', accentBg: 'bg-emerald-500/10', text: 'text-emerald-300', ring: 'border-emerald-500/40' },
  violet: { accentHex: '#A78BFA', accentBg: 'bg-violet-500/10', text: 'text-violet-300', ring: 'border-violet-500/40' },
  rose: { accentHex: '#FB7185', accentBg: 'bg-rose-500/10', text: 'text-rose-300', ring: 'border-rose-500/40' }
};

// Custom Root Node (Calm, Draftsman Style)
function ChapterRootNode() {
  return (
    <div className="px-5 py-2 rounded-xl bg-[#161B26] border border-white/[0.12] shadow-sm flex items-center gap-2 select-none">
      <Atom className="w-4 h-4 text-sky-400" />
      <span className="font-semibold text-xs sm:text-sm text-slate-100 tracking-tight">
        Physical quantities
      </span>
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !bg-sky-400 !border-none" />
    </div>
  );
}

// Custom Stream Node (Sentence Case, Quiet Neutral)
function StreamWaypointNode({ data }: { data: { title: string; color: string; accentHex: string } }) {
  return (
    <div
      className="px-3.5 py-1.5 rounded-lg bg-[#121622] border border-white/[0.08] shadow-sm flex items-center gap-2 text-xs select-none"
      style={{ borderLeftColor: data.accentHex, borderLeftWidth: '2.5px' }}
    >
      <Handle type="target" position={Position.Top} className="!w-1.5 !h-1.5 !border-none" style={{ backgroundColor: data.accentHex }} />
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.accentHex }} />
      <span className="text-slate-200 font-medium">{data.title}</span>
      <Handle type="source" position={Position.Bottom} className="!w-1.5 !h-1.5 !border-none" style={{ backgroundColor: data.accentHex }} />
    </div>
  );
}

const nodeTypes = {
  chapterRoot: ChapterRootNode,
  streamNode: StreamWaypointNode,
  moduleRootNode: FlowModuleRootNode,
  conceptNode: FlowConceptNode
};

const edgeTypes = {
  organicCurved: OrganicCurvedEdge
};

export function ChapterFlowCanvas({
  selectedConceptId,
  onSelectConcept,
  onSelectTab,
  onSelectConceptIndex,
  mode,
  setMode
}: ChapterFlowCanvasProps) {
  // Find active concept and its parent module
  const activeData = useMemo(() => {
    if (!selectedConceptId) return null;
    for (const mod of CONCEPT_MODULES) {
      const c = mod.concepts.find(item => item.id === selectedConceptId);
      if (c) return { concept: c, module: mod };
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

  // Generate Nodes
  const nodes = useMemo<Node[]>(() => {
    const list: Node[] = [];

    // 1. Chapter Root
    list.push({
      id: 'chapter-root',
      type: 'chapterRoot',
      position: { x: 550, y: 10 },
      data: {},
      draggable: false
    });

    // 2. Stream Nodes
    list.push({
      id: 'stream-a',
      type: 'streamNode',
      position: { x: 230, y: 90 },
      data: {
        title: 'Stream A: Measurement & reporting',
        color: 'cyan',
        accentHex: '#38BDF8'
      },
      draggable: false
    });

    list.push({
      id: 'stream-b',
      type: 'streamNode',
      position: { x: 880, y: 90 },
      data: {
        title: 'Stream B: Dimensional reasoning',
        color: 'violet',
        accentHex: '#A78BFA'
      },
      draggable: false
    });

    // 3. Module & Concept Columns (supports 7+ modules cleanly)
    const colX = [40, 270, 510, 750, 990, 1230, 1470];

    CONCEPT_MODULES.forEach((mod, modIdx) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;
      const x = colX[modIdx] ?? 40 + modIdx * 240;

      // Module Node
      list.push({
        id: `mod-${mod.id}`,
        type: 'moduleRootNode',
        position: { x, y: 170 },
        data: {
          title: mod.shortTitle || mod.title,
          moduleNumber: `0${mod.moduleNumber}`,
          iconName: mod.iconName,
          accentHex: colors.accentHex,
          conceptCue: mod.conceptCue
        },
        draggable: false
      });

      // 5 Concepts vertically under module
      mod.concepts.forEach((concept, cIdx) => {
        const isSelected = selectedConceptId === concept.id;
        list.push({
          id: concept.id,
          type: 'conceptNode',
          position: { x: x + 15, y: 255 + cIdx * 75 },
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

    // Root -> Streams
    list.push({
      id: 'e-root-streamA',
      source: 'chapter-root',
      target: 'stream-a',
      type: 'organicCurved',
      data: { accentHex: '#38BDF8', curvature: 0.5 },
      style: { stroke: '#38BDF8', strokeWidth: 1.5 }
    });
    list.push({
      id: 'e-root-streamB',
      source: 'chapter-root',
      target: 'stream-b',
      type: 'organicCurved',
      data: { accentHex: '#A78BFA', curvature: 0.5 },
      style: { stroke: '#A78BFA', strokeWidth: 1.5 }
    });

    // Stream A -> M1, M2
    list.push({
      id: 'e-sa-m1',
      source: 'stream-a',
      target: 'mod-m1',
      type: 'organicCurved',
      data: { accentHex: '#38BDF8', curvature: 0.4 },
      style: { stroke: '#38BDF8', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });
    list.push({
      id: 'e-sa-m2',
      source: 'stream-a',
      target: 'mod-m2',
      type: 'organicCurved',
      data: { accentHex: '#F59E0B', curvature: 0.4 },
      style: { stroke: '#F59E0B', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });
    list.push({
      id: 'e-sa-m6',
      source: 'stream-a',
      target: 'mod-m6',
      type: 'organicCurved',
      data: { accentHex: '#FB7185', curvature: 0.4 },
      style: { stroke: '#FB7185', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });
    list.push({
      id: 'e-sa-m7',
      source: 'stream-a',
      target: 'mod-m7',
      type: 'organicCurved',
      data: { accentHex: '#38BDF8', curvature: 0.4 },
      style: { stroke: '#38BDF8', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });

    // Stream B -> M3, M4, M5
    list.push({
      id: 'e-sb-m3',
      source: 'stream-b',
      target: 'mod-m3',
      type: 'organicCurved',
      data: { accentHex: '#34D399', curvature: 0.4 },
      style: { stroke: '#34D399', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });
    list.push({
      id: 'e-sb-m4',
      source: 'stream-b',
      target: 'mod-m4',
      type: 'organicCurved',
      data: { accentHex: '#A78BFA', curvature: 0.4 },
      style: { stroke: '#A78BFA', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });
    list.push({
      id: 'e-sb-m5',
      source: 'stream-b',
      target: 'mod-m5',
      type: 'organicCurved',
      data: { accentHex: '#FB7185', curvature: 0.4 },
      style: { stroke: '#FB7185', strokeWidth: 1.5, strokeDasharray: '3 3' }
    });

    // Module -> Concepts (cascade down)
    CONCEPT_MODULES.forEach((mod) => {
      const colors = COLOR_MAP[mod.color] || COLOR_MAP.cyan;

      mod.concepts.forEach((concept, idx) => {
        const isChildActive = selectedConceptId === concept.id;
        const parentId = idx === 0 ? `mod-${mod.id}` : mod.concepts[idx - 1].id;

        list.push({
          id: `e-${mod.id}-${concept.id}`,
          source: parentId,
          target: concept.id,
          type: 'organicCurved',
          animated: isChildActive,
          data: {
            isActive: isChildActive,
            accentHex: colors.accentHex,
            curvature: 0.4
          },
          style: {
            stroke: isChildActive ? colors.accentHex : '#334155',
            strokeWidth: isChildActive ? 2 : 1.5,
            strokeDasharray: isChildActive ? undefined : '2 2'
          }
        });
      });
    });

    // Cross-links
    CROSS_LINKS.forEach((cl) => {
      list.push({
        id: `cl-${cl.id}`,
        source: `mod-${cl.sourceId}`,
        target: `mod-${cl.targetId}`,
        type: 'organicCurved',
        animated: true,
        data: {
          accentHex: '#38BDF8',
          curvature: 0.6
        },
        label: cl.relationLabel,
        labelStyle: { fill: '#38BDF8', fontSize: 10, fontWeight: 500 },
        style: { stroke: '#38BDF8', strokeWidth: 1.5, strokeDasharray: '4 4' }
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

  return (
    <div className="relative w-full h-[460px] sm:h-[620px] rounded-2xl bg-[#0B0D14] border border-white/[0.08] overflow-hidden">
      {/* Top Overlay Toolbar */}
      <div className="absolute top-3 left-3 right-3 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto bg-[#141824]/95 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/[0.08] text-xs shadow-sm">
          <span className="font-medium text-slate-100 flex items-center gap-1.5 text-[11px] sm:text-xs">
            <Atom className="w-3.5 h-3.5 text-sky-400" />
            Concept graph
          </span>
          <span className="text-slate-400 text-[11px] hidden sm:inline">· Select any node to revise</span>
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

      {/* React Flow Core */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#1E293B" />
        <Controls className="!bg-[#141824] !border-white/[0.08] !rounded-lg !overflow-hidden [&>button]:!bg-[#141824] [&>button]:!border-white/[0.08] [&>button]:!fill-slate-300" />
        <MiniMap
          nodeColor={(n) => {
            if (n.type === 'chapterRoot') return '#38BDF8';
            if (n.type === 'streamNode') return '#A78BFA';
            if (n.type === 'moduleRootNode') return '#F59E0B';
            return '#334155';
          }}
          className="!bg-[#141824] !border-white/[0.08] !rounded-lg hidden sm:block"
        />
      </ReactFlow>

      {/* Floating Revision Inspector Drawer */}
      {activeData && (
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-auto sm:right-4 sm:w-96 z-30 bg-[#121622]/95 backdrop-blur-md border border-white/[0.12] rounded-xl shadow-xl p-3.5 sm:p-4 text-xs space-y-3 animate-in fade-in duration-150 max-h-[70%] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLOR_MAP[activeData.module.color]?.accentHex || '#38BDF8' }} />
              <h4 className="font-semibold text-white text-sm">{activeData.concept.title}</h4>
            </div>
            <button
              onClick={() => onSelectConcept(null)}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-slate-300 leading-relaxed">{activeData.concept.detail.keyIdea}</p>

          {renderedFormula && (
            <div className="p-2.5 rounded-lg bg-[#0B0D14] border border-white/[0.08]">
              <div dangerouslySetInnerHTML={{ __html: renderedFormula }} />
            </div>
          )}

          {activeData.concept.detail.examTrap && (
            <div className="p-2.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500/70 text-amber-200 text-xs flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-amber-300 font-medium">Exam trap: </strong>
                {activeData.concept.detail.examTrap}
              </span>
            </div>
          )}

          {/* Recall challenge */}
          <div className="pt-1 border-t border-white/[0.08] space-y-1.5 text-xs">
            <p className="text-slate-400">
              <span className="font-medium text-slate-300">Recall question: </span>
              "{activeData.concept.detail.recallQuestion}"
            </p>
            {!isAnswerRevealed ? (
              <button
                onClick={() => setIsAnswerRevealed(true)}
                className="px-3 py-1.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-medium hover:bg-emerald-500/25 transition-colors"
              >
                Reveal answer
              </button>
            ) : (
              <p className="text-emerald-300 font-medium pt-0.5">✓ {activeData.concept.detail.recallAnswer}</p>
            )}
          </div>

          <div className="pt-1 flex items-center justify-between text-xs">
            <button
              onClick={() => {
                onSelectConceptIndex?.(activeData.module.moduleIndex);
                onSelectTab?.('read');
              }}
              className="text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Detailed read
            </button>
            <span className="text-slate-400 font-mono text-[10px]">
              Module 0{activeData.module.moduleNumber}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChapterFlowCanvas;
