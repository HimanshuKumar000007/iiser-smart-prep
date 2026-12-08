'use client';

import React, { useMemo, useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Eye, BrainCircuit, BookOpen } from 'lucide-react';
import { CONCEPT_MODULES, type ConceptMapModule } from '../ConceptMapData';
import { FlowConceptNode, FlowModuleRootNode } from './CustomFlowNodes';
import { OrganicCurvedEdge } from './OrganicCurvedEdge';

interface ChapterFlowCanvasProps {
  selectedModuleId: string | null;
  onSelectModule: (moduleId: string) => void;
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
}

const BASE_POSITIONS: Record<string, { x: number; y: number }> = {
  m1: { x: 80, y: 70 },
  m2: { x: 760, y: 70 },
  m3: { x: 1440, y: 70 },
  m4: { x: 80, y: 490 },
  m5: { x: 760, y: 490 },
  m6: { x: 1440, y: 490 },
};

function buildGraphElements(
  selectedModuleId: string | null,
  mode: 'overview' | 'recall'
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  CONCEPT_MODULES.forEach((mod: ConceptMapModule) => {
    const base = BASE_POSITIONS[mod.id] || { x: 100, y: 100 };
    const isSelected = selectedModuleId === mod.id;

    nodes.push({
      id: mod.id,
      type: 'moduleRoot',
      position: base,
      data: {
        moduleId: mod.id,
        moduleNumber: `MODULE ${mod.moduleNumber}`,
        title: mod.shortTitle,
        iconName: mod.iconName,
        accentHex: mod.accentHex,
        accentBg: mod.accentBg,
        borderColor: mod.borderColor,
        conceptCount: mod.subConcepts.length,
        isSelected,
        readTabConceptIndex: mod.readTabConceptIndex,
      },
    });

    const cols = 2;
    const xSpacing = 225;
    const ySpacing = 122;

    mod.subConcepts.forEach((sub, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const offsetX = col === 0 ? -115 : 115;
      const offsetY = 148 + row * ySpacing;
      const nodeId = `${mod.id}-${sub.id}`;

      nodes.push({
        id: nodeId,
        type: 'conceptNode',
        position: {
          x: base.x + offsetX + (col === 0 ? 0 : xSpacing - 200),
          y: base.y + offsetY,
        },
        data: {
          moduleId: mod.id,
          subConceptId: sub.id,
          title: sub.title,
          shortCue: sub.shortCue,
          hasFormula: Boolean(sub.formula),
          hasTrap: Boolean(sub.keyTrap),
          accentHex: mod.accentHex,
          accentBg: mod.accentBg,
          borderColor: mod.borderColor,
          mode,
        },
      });

      edges.push({
        id: `e-${mod.id}-${nodeId}`,
        source: mod.id,
        target: nodeId,
        type: 'organic',
        style: {
          stroke: mod.accentHex,
          strokeWidth: isSelected ? 2.4 : 1.5,
          opacity: isSelected ? 0.85 : 0.45,
        },
      });
    });

    mod.enables.forEach((targetId) => {
      const targetExists = CONCEPT_MODULES.some((m) => m.id === targetId);
      if (!targetExists) return;
      edges.push({
        id: `link-${mod.id}-${targetId}`,
        source: mod.id,
        target: targetId,
        type: 'organic',
        animated: isSelected || selectedModuleId === targetId,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: mod.accentHex,
        },
        style: {
          stroke: mod.accentHex,
          strokeWidth: 2.5,
          strokeDasharray: '6 4',
          opacity: 0.75,
        },
      });
    });
  });

  return { nodes, edges };
}

export function ChapterFlowCanvas({
  selectedModuleId,
  onSelectModule,
  onSelectConcept,
  onSelectTab,
}: ChapterFlowCanvasProps) {
  const [mode, setMode] = useState<'overview' | 'recall'>('overview');

  const nodeTypes = useMemo<any>(
    () => ({
      conceptNode: FlowConceptNode,
      moduleRoot: FlowModuleRootNode,
    }),
    []
  );

  const edgeTypes = useMemo<any>(
    () => ({
      organic: OrganicCurvedEdge,
    }),
    []
  );

  const initialGraph = useMemo(
    () => buildGraphElements(selectedModuleId, mode),
    [selectedModuleId, mode]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialGraph.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialGraph.edges);

  useEffect(() => {
    const updated = buildGraphElements(selectedModuleId, mode);
    setNodes(updated.nodes);
    setEdges(updated.edges);
  }, [selectedModuleId, mode, setNodes, setEdges]);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const moduleId = (node.data as any)?.moduleId;
      if (typeof moduleId === 'string') {
        onSelectModule(moduleId);
      }
    },
    [onSelectModule]
  );

  const selectedMod = CONCEPT_MODULES.find((m) => m.id === selectedModuleId) || CONCEPT_MODULES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#080C1F] border border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('overview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              mode === 'overview'
                ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Overview Cues
          </button>
          <button
            type="button"
            onClick={() => setMode('recall')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              mode === 'recall'
                ? 'bg-purple-500/20 text-purple-200 border-purple-400/50'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            Active Recall Mode
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/65">
          <span>
            Selected:{' '}
            <strong className="text-white">
              M{selectedMod.moduleNumber} — {selectedMod.shortTitle}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => {
              onSelectConcept?.(selectedMod.readTabConceptIndex);
              onSelectTab?.('read');
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-semibold transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Open Lesson
          </button>
        </div>
      </div>

      <div className="h-[640px] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#050816]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={handleNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          minZoom={0.35}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1} color="rgba(255,255,255,0.12)" />
          <Controls className="!bg-[#080C1F] !border-white/15 !text-white" />
          <MiniMap
            className="!bg-[#080C1F] !border-white/15"
            maskColor="rgba(5, 8, 22, 0.72)"
            nodeColor={(n) => ((n.data as any)?.accentHex as string) || '#38BDF8'}
          />
        </ReactFlow>
      </div>
    </div>
  );
}
