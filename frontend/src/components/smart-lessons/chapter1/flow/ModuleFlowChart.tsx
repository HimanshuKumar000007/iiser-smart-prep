'use client';

import React, { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  type Node,
  type Edge,
  type NodeMouseHandler
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import type { ConceptModuleData } from '../ConceptMapData';
import { FlowConceptNode, FlowModuleRootNode, type ConceptNodeData, type ModuleRootNodeData } from './CustomFlowNodes';
import { OrganicCurvedEdge } from './OrganicCurvedEdge';

interface ModuleFlowChartProps {
  module: ConceptModuleData;
  selectedConceptId: string | null;
  onSelectConcept: (id: string) => void;
  mode: 'explore' | 'quick' | 'recall';
}

const COLOR_MAP: Record<string, { accentHex: string; accentBg: string; text: string; ring: string }> = {
  cyan: {
    accentHex: '#38BDF8',
    accentBg: 'bg-sky-500/10',
    text: 'text-sky-300',
    ring: 'border-sky-500/40'
  },
  amber: {
    accentHex: '#F59E0B',
    accentBg: 'bg-amber-500/10',
    text: 'text-amber-300',
    ring: 'border-amber-500/40'
  },
  emerald: {
    accentHex: '#34D399',
    accentBg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    ring: 'border-emerald-500/40'
  },
  violet: {
    accentHex: '#A78BFA',
    accentBg: 'bg-violet-500/10',
    text: 'text-violet-300',
    ring: 'border-violet-500/40'
  },
  rose: {
    accentHex: '#FB7185',
    accentBg: 'bg-rose-500/10',
    text: 'text-rose-300',
    ring: 'border-rose-500/40'
  }
};

const nodeTypes = {
  conceptNode: FlowConceptNode,
  moduleRootNode: FlowModuleRootNode
};

const edgeTypes = {
  organicCurved: OrganicCurvedEdge
};

export function ModuleFlowChart({
  module,
  selectedConceptId,
  onSelectConcept,
  mode
}: ModuleFlowChartProps) {
  const colors = COLOR_MAP[module.color] || COLOR_MAP.cyan;

  // Build React Flow nodes
  const nodes = useMemo<Node[]>(() => {
    // 1. Root Header Node
    const rootNode: Node<ModuleRootNodeData> = {
      id: `root-${module.id}`,
      type: 'moduleRootNode',
      position: { x: 310, y: 15 },
      data: {
        title: module.title,
        moduleNumber: `0${module.moduleNumber}`,
        iconName: module.iconName,
        accentHex: colors.accentHex,
        conceptCue: module.conceptCue
      },
      selectable: false,
      draggable: false
    };

    // 2. Concept Nodes (5 columns)
    const conceptNodes: Node<ConceptNodeData>[] = module.concepts.map((concept, index) => {
      const isSelected = selectedConceptId === concept.id;
      const xPos = 20 + index * 170; // 20, 190, 360, 530, 700

      return {
        id: concept.id,
        type: 'conceptNode',
        position: { x: xPos, y: 105 },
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
        selectable: true,
        draggable: false
      };
    });

    return [rootNode, ...conceptNodes];
  }, [module, selectedConceptId, mode, colors]);

  // Build React Flow edges connecting root to each concept
  const edges = useMemo<Edge[]>(() => {
    return module.concepts.map((concept) => {
      const isChildActive = selectedConceptId === concept.id;

      return {
        id: `e-${module.id}-${concept.id}`,
        source: `root-${module.id}`,
        target: concept.id,
        type: 'organicCurved',
        animated: isChildActive,
        data: {
          isActive: isChildActive,
          accentHex: colors.accentHex,
          curvature: 0.5
        },
        style: {
          stroke: isChildActive ? colors.accentHex : '#334155',
          strokeWidth: isChildActive ? 2 : 1.5,
          strokeDasharray: isChildActive ? undefined : '3 3'
        }
      };
    });
  }, [module, selectedConceptId, colors]);

  const handleNodeClick: NodeMouseHandler = (_, node) => {
    if (node.type === 'conceptNode') {
      onSelectConcept(node.id);
    }
  };

  return (
    <div className="w-full relative rounded-2xl bg-[#0B0D14] border border-white/[0.08] overflow-hidden my-2">
      {/* Visual Header Indicator */}
      <div className="absolute top-2.5 left-3 z-10 text-[11px] font-mono text-slate-400 flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accentHex }} />
        <span>Interactive React Flow branch · Select a concept to inspect</span>
      </div>

      <div className="w-full h-[180px] sm:h-[200px]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodeClick={handleNodeClick}
          fitView
          fitViewOptions={{ padding: 0.1 }}
          nodesDraggable={false}
          nodesConnectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={14}
            size={1}
            color="#1E293B"
          />
        </ReactFlow>
      </div>

      {/* Mobile Touch-Friendly Concept Chips */}
      <div className="sm:hidden px-3 pb-3 pt-1 grid grid-cols-1 gap-1.5 border-t border-white/[0.08]">
        {module.concepts.map((concept) => {
          const isSelected = selectedConceptId === concept.id;
          const isHighYield = concept.detail.isHighYield;
          const isQuickHighlight = mode === 'quick' && isHighYield;

          return (
            <button
              key={concept.id}
              onClick={() => onSelectConcept(concept.id)}
              className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors duration-150 flex items-center justify-between min-h-[44px] ${
                isSelected
                  ? 'bg-[#1C2230] text-white font-medium border border-white/20'
                  : isQuickHighlight
                  ? 'bg-amber-500/10 text-amber-200 border border-amber-500/30'
                  : 'bg-[#141824] text-slate-300 border border-white/[0.08] hover:bg-[#1A2030]'
              }`}
            >
              <span className="truncate">{concept.title}</span>
              {concept.shortCue && (
                <span className="text-[10px] font-mono text-slate-400 shrink-0 ml-2">
                  {concept.shortCue}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ModuleFlowChart;
