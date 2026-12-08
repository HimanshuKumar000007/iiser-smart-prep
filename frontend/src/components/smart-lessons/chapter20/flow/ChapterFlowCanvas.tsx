'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { FlowConceptNode, FlowModuleRootNode } from './CustomFlowNodes';
import { OrganicCurvedEdge } from './OrganicCurvedEdge';
import { CONCEPT_MODULES, STREAMS, type ConceptMapModule } from '../ConceptMapData';
import { InlineMath } from '../ConceptMapVisuals';
import { X, ArrowRight, ExternalLink, Zap, HelpCircle } from 'lucide-react';

interface ChapterFlowCanvasProps {
  onSelectConcept?: (index: number) => void;
  onSelectTab?: (tab: 'read' | 'notes' | 'formulas' | 'concept_map' | 'practice') => void;
}

export function ChapterFlowCanvas({ onSelectConcept, onSelectTab }: ChapterFlowCanvasProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>('m1');
  const [activeDrawer, setActiveDrawer] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'explore' | 'quick' | 'recall'>('explore');

  const selectedModule = useMemo(() => {
    return CONCEPT_MODULES.find((m) => m.id === selectedModuleId) || CONCEPT_MODULES[0];
  }, [selectedModuleId]);

  // Build nodes
  const initialNodes = useMemo(() => {
    const nodes: Node[] = [];
    const streamA = CONCEPT_MODULES.filter((m) => m.streamId === 'stream_a');
    const streamB = CONCEPT_MODULES.filter((m) => m.streamId === 'stream_b');

    // Layout configuration
    const colSpacing = 280;
    const startX_A = 60;
    const startY_A = 80;

    const startX_B = 60;
    const startY_B = 520;

    // Stream A modules (m1, m2, m3, m4)
    streamA.forEach((mod, idx) => {
      const rootX = startX_A + idx * colSpacing;
      const rootY = startY_A;

      nodes.push({
        id: mod.id,
        type: 'moduleRootNode',
        position: { x: rootX, y: rootY },
        data: {
          id: mod.id,
          moduleNumber: mod.moduleNumber,
          title: mod.title,
          streamTitle: 'Stream A: Foundations',
          iconName: mod.iconName,
          accentHex: mod.accentHex,
          accentBg: mod.accentBg,
          borderColor: mod.borderColor,
          conceptCount: mod.subConcepts.length,
          isSelected: selectedModuleId === mod.id
        }
      });

      // Subconcept children
      mod.subConcepts.forEach((sub, subIdx) => {
        nodes.push({
          id: sub.id,
          type: 'conceptNode',
          position: { x: rootX + 15, y: rootY + 140 + subIdx * 115 },
          data: {
            id: sub.id,
            title: sub.title,
            shortCue: sub.shortCue,
            hasFormula: sub.hasFormula,
            hasTrap: sub.hasTrap,
            isHighYield: sub.isHighYield,
            accentHex: mod.accentHex,
            accentBg: mod.accentBg,
            textColor: mod.accentHex,
            borderColor: mod.borderColor,
            isSelected: selectedModuleId === mod.id,
            mode: viewMode
          }
        });
      });
    });

    // Stream B modules (m5, m6, m7)
    streamB.forEach((mod, idx) => {
      const rootX = startX_B + idx * (colSpacing * 1.3);
      const rootY = startY_B;

      nodes.push({
        id: mod.id,
        type: 'moduleRootNode',
        position: { x: rootX, y: rootY },
        data: {
          id: mod.id,
          moduleNumber: mod.moduleNumber,
          title: mod.title,
          streamTitle: 'Stream B: Dynamics & AC',
          iconName: mod.iconName,
          accentHex: mod.accentHex,
          accentBg: mod.accentBg,
          borderColor: mod.borderColor,
          conceptCount: mod.subConcepts.length,
          isSelected: selectedModuleId === mod.id
        }
      });

      // Subconcept children
      mod.subConcepts.forEach((sub, subIdx) => {
        nodes.push({
          id: sub.id,
          type: 'conceptNode',
          position: { x: rootX + 15, y: rootY + 140 + subIdx * 115 },
          data: {
            id: sub.id,
            title: sub.title,
            shortCue: sub.shortCue,
            hasFormula: sub.hasFormula,
            hasTrap: sub.hasTrap,
            isHighYield: sub.isHighYield,
            accentHex: mod.accentHex,
            accentBg: mod.accentBg,
            textColor: mod.accentHex,
            borderColor: mod.borderColor,
            isSelected: selectedModuleId === mod.id,
            mode: viewMode
          }
        });
      });
    });

    return nodes;
  }, [selectedModuleId, viewMode]);

  // Build edges
  const initialEdges = useMemo(() => {
    const edges: Edge[] = [];

    // Intra-module parent to child edges
    CONCEPT_MODULES.forEach((mod) => {
      mod.subConcepts.forEach((sub) => {
        edges.push({
          id: `e-${mod.id}-${sub.id}`,
          source: mod.id,
          target: sub.id,
          type: 'organic',
          style: { stroke: mod.accentHex }
        });
      });
    });

    // Sequential inter-module progression
    edges.push(
      { id: 'seq-m1-m2', source: 'm1', target: 'm2', type: 'organic', style: { stroke: '#38BDF8' } },
      { id: 'seq-m2-m3', source: 'm2', target: 'm3', type: 'organic', style: { stroke: '#06B6D4' } },
      { id: 'seq-m3-m4', source: 'm3', target: 'm4', type: 'organic', style: { stroke: '#10B981' } },
      { id: 'seq-m4-m5', source: 'm4', target: 'm5', type: 'organic', style: { stroke: '#F59E0B' } },
      { id: 'seq-m5-m6', source: 'm5', target: 'm6', type: 'organic', style: { stroke: '#10B981' } },
      { id: 'seq-m6-m7', source: 'm6', target: 'm7', type: 'organic', style: { stroke: '#8B5CF6' } }
    );

    return edges;
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync node selection
  React.useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    // Check if clicked node is a module root or child
    let matched = CONCEPT_MODULES.find((m) => m.id === node.id);
    if (!matched) {
      matched = CONCEPT_MODULES.find((m) => m.subConcepts.some((s) => s.id === node.id));
    }
    if (matched) {
      setSelectedModuleId(matched.id);
      setActiveDrawer(true);
    }
  }, []);

  const nodeTypes = useMemo(
    () => ({
      conceptNode: FlowConceptNode,
      moduleRootNode: FlowModuleRootNode
    }),
    []
  );

  const edgeTypes = useMemo(
    () => ({
      organic: OrganicCurvedEdge
    }),
    []
  );

  return (
    <div className="relative w-full h-[650px] bg-[#050816] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Top Bar inside Flow */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto bg-[#080C1F]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-white/80 font-semibold">Interactive React Flow Canvas</span>
          <span className="text-white/40">|</span>
          <span className="text-white/60">7 Modules • 14 Concepts</span>
        </div>

        {/* View mode toggle */}
        <div className="pointer-events-auto bg-[#080C1F]/90 backdrop-blur-md border border-white/10 p-1 rounded-xl shadow-lg flex items-center gap-1 text-xs">
          <button
            onClick={() => setViewMode('explore')}
            className={`px-2.5 py-1 rounded-lg transition font-medium ${
              viewMode === 'explore'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Explore
          </button>
          <button
            onClick={() => setViewMode('quick')}
            className={`px-2.5 py-1 rounded-lg transition font-medium ${
              viewMode === 'quick'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Compact
          </button>
          <button
            onClick={() => setViewMode('recall')}
            className={`px-2.5 py-1 rounded-lg transition font-medium ${
              viewMode === 'recall'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Self-Recall
          </button>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.5}
        className="react-flow-dark"
      >
        <Background color="#1E293B" gap={20} size={1} />
        <Controls className="!bg-[#0A0E1A] !border-white/10 !fill-white/80 !shadow-lg" />
        <MiniMap
          nodeColor={(node) => (node.type === 'moduleRootNode' ? '#38BDF8' : '#1E293B')}
          maskColor="rgba(5, 8, 22, 0.75)"
          className="!bg-[#080C1F] !border-white/10 !rounded-xl overflow-hidden"
        />
      </ReactFlow>

      {/* Slide-out Inspector Drawer */}
      {activeDrawer && (
        <div className="absolute top-0 right-0 w-full sm:w-96 h-full bg-[#080C1F]/95 backdrop-blur-xl border-l border-white/10 p-5 z-20 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span
                className="text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
                style={{
                  color: selectedModule.accentHex,
                  backgroundColor: selectedModule.accentBg,
                  borderColor: selectedModule.borderColor
                }}
              >
                MODULE {selectedModule.moduleNumber}
              </span>
              <button
                onClick={() => setActiveDrawer(false)}
                className="p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="text-base font-bold text-white font-heading">{selectedModule.title}</h3>
              <p className="text-xs text-white/60 mt-1 leading-relaxed">
                {selectedModule.description}
              </p>
            </div>

            {/* Formula box */}
            <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
              <span className="text-[10px] font-mono uppercase text-white/40 block mb-1">
                Governing Equation
              </span>
              <div className="text-cyan-300 font-mono text-xs">
                <InlineMath math={selectedModule.keyFormula} />
              </div>
            </div>

            {/* Subconcepts */}
            <div>
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-wider block mb-2">
                Pillars & Focus Areas
              </span>
              <div className="space-y-2">
                {selectedModule.subConcepts.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-200">{sub.title}</span>
                      {sub.isHighYield && (
                        <span className="text-[9px] px-1 py-0.2 rounded font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          HY
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-[11px]">{sub.shortCue}</p>
                    {sub.formula && (
                      <div className="pt-1 text-[11px] text-cyan-400 font-mono">
                        <InlineMath math={sub.formula} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pitfall alert */}
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 text-xs text-rose-300">
              <span className="font-bold block mb-1">⚠️ Common Exam Pitfall:</span>
              <p className="text-[11px] text-rose-200/80 leading-relaxed">
                {selectedModule.pitfalls[0]}
              </p>
            </div>
          </div>

          {/* Action deep link */}
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => {
                if (onSelectConcept) onSelectConcept(selectedModule.readTabConceptIndex);
                if (onSelectTab) onSelectTab('read');
              }}
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-900/30 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Study Module in Read Tab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
