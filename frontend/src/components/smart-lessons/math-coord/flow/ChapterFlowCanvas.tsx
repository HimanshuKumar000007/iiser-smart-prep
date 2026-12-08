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
import { X, ArrowRight, Zap, Layers, Sparkles, Compass } from 'lucide-react';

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

    // Stream A column (left)
    streamA.forEach((mod, modIdx) => {
      const rootY = modIdx * 280 + 40;
      const rootX = 60;

      nodes.push({
        id: mod.id,
        type: 'moduleRoot',
        position: { x: rootX, y: rootY },
        data: {
          id: mod.id,
          moduleNumber: `MODULE ${mod.moduleNumber}`,
          title: mod.title,
          streamTitle: 'Stream A · Cartesian Plane & Straight Lines',
          accentHex: mod.accentHex,
          accentBg: mod.accentBg,
          borderColor: mod.borderColor,
          conceptCount: mod.subConcepts.length,
          isSelected: mod.id === selectedModuleId
        }
      });

      mod.subConcepts.forEach((sub, subIdx) => {
        nodes.push({
          id: sub.id,
          type: 'conceptNode',
          position: { x: rootX + 270, y: rootY - 40 + subIdx * 90 },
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
            mode: viewMode
          }
        });
      });
    });

    // Stream B column (right)
    streamB.forEach((mod, modIdx) => {
      const rootY = modIdx * 280 + 40;
      const rootX = 620;

      nodes.push({
        id: mod.id,
        type: 'moduleRoot',
        position: { x: rootX, y: rootY },
        data: {
          id: mod.id,
          moduleNumber: `MODULE ${mod.moduleNumber}`,
          title: mod.title,
          streamTitle: 'Stream B · Conic Sections & Focal Laws',
          accentHex: mod.accentHex,
          accentBg: mod.accentBg,
          borderColor: mod.borderColor,
          conceptCount: mod.subConcepts.length,
          isSelected: mod.id === selectedModuleId
        }
      });

      mod.subConcepts.forEach((sub, subIdx) => {
        nodes.push({
          id: sub.id,
          type: 'conceptNode',
          position: { x: rootX + 270, y: rootY - 40 + subIdx * 90 },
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

    CONCEPT_MODULES.forEach((mod) => {
      mod.subConcepts.forEach((sub) => {
        edges.push({
          id: `e-${mod.id}-${sub.id}`,
          source: mod.id,
          target: sub.id,
          type: 'organicCurved',
          style: { stroke: mod.accentHex }
        });
      });
    });

    // Sequence inside Stream A: m1 -> m2 -> m3
    edges.push({
      id: 'e-m1-m2',
      source: 'm1',
      target: 'm2',
      type: 'organicCurved',
      style: { stroke: '#06B6D4' }
    });
    edges.push({
      id: 'e-m2-m3',
      source: 'm2',
      target: 'm3',
      type: 'organicCurved',
      style: { stroke: '#0EA5E9' }
    });

    // Cross-stream connection: m3 -> m4 (General line distance bridges to Conic focus-directrix)
    edges.push({
      id: 'e-m3-m4',
      source: 'm3',
      target: 'm4',
      type: 'organicCurved',
      style: { stroke: '#8B5CF6', strokeDasharray: '5,5' }
    });

    // Sequence inside Stream B: m4 -> m5 -> m6
    edges.push({
      id: 'e-m4-m5',
      source: 'm4',
      target: 'm5',
      type: 'organicCurved',
      style: { stroke: '#A855F7' }
    });
    edges.push({
      id: 'e-m5-m6',
      source: 'm5',
      target: 'm6',
      type: 'organicCurved',
      style: { stroke: '#EC4899' }
    });

    return edges;
  }, []);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const nodeTypes = useMemo(
    () => ({
      conceptNode: FlowConceptNode,
      moduleRoot: FlowModuleRootNode
    }),
    []
  );

  const edgeTypes = useMemo(
    () => ({
      organicCurved: OrganicCurvedEdge
    }),
    []
  );

  const handleNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    const foundModule = CONCEPT_MODULES.find(
      (m) => m.id === node.id || m.subConcepts.some((s) => s.id === node.id)
    );
    if (foundModule) {
      setSelectedModuleId(foundModule.id);
      setActiveDrawer(true);
    }
  }, []);

  return (
    <div className="relative w-full h-[620px] rounded-2xl overflow-hidden border border-white/10 bg-[#050816] shadow-2xl">
      {/* Canvas Top HUD */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 bg-[#080C1F]/90 backdrop-blur-md p-2 rounded-xl border border-white/10 text-xs">
        <span className="text-[11px] font-mono text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-500/10">
          COORDINATE GEOMETRY FLOW
        </span>
        <div className="h-3 w-[1px] bg-white/20" />
        <button
          onClick={() => setViewMode('explore')}
          className={`px-2 py-1 rounded font-mono cursor-pointer transition ${
            viewMode === 'explore'
              ? 'bg-cyan-500/20 text-cyan-300 font-bold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          Explore
        </button>
        <button
          onClick={() => setViewMode('recall')}
          className={`px-2 py-1 rounded font-mono cursor-pointer transition ${
            viewMode === 'recall'
              ? 'bg-amber-500/20 text-amber-300 font-bold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          Active Recall
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.5}
      >
        <Background color="#1E293B" gap={20} size={1} />
        <Controls className="!bg-[#080C1F] !border-white/10 !fill-white" />
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
          className="!bg-[#080C1F] !border !border-white/10 !rounded-xl overflow-hidden"
          nodeColor={(n) => {
            if (n.type === 'moduleRoot') return '#06B6D4';
            return '#64748B';
          }}
        />
      </ReactFlow>

      {/* Drawer */}
      {activeDrawer && (
        <div className="absolute top-0 right-0 w-full sm:w-[380px] h-full bg-[#080C1F]/95 backdrop-blur-xl border-l border-white/10 p-5 z-20 overflow-y-auto space-y-4 shadow-2xl transition-all">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                MODULE {selectedModule.moduleNumber}
              </span>
              <h3 className="text-sm font-bold text-white font-heading">
                {selectedModule.title}
              </h3>
            </div>
            <button
              onClick={() => setActiveDrawer(false)}
              className="p-1.5 rounded-lg text-white/50 hover:text-white bg-white/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-white/70 leading-relaxed">
            {selectedModule.description}
          </p>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
              Core Formula Anchor
            </span>
            <div className="text-xs text-cyan-200 overflow-x-auto py-1">
              <InlineMath math={selectedModule.keyFormula} />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-white font-heading">
              Sub-Concepts in Module
            </span>
            <div className="space-y-1.5">
              {selectedModule.subConcepts.map((sub) => (
                <div
                  key={sub.id}
                  className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs"
                >
                  <span className="text-white/80">{sub.title}</span>
                  {sub.isHighYield && (
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                      High Yield
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {selectedModule.pitfalls && selectedModule.pitfalls.length > 0 && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
              <span className="text-[11px] font-bold text-amber-300 font-heading block">
                IISER Trap &amp; Pitfall
              </span>
              <ul className="text-xs text-amber-200/80 list-disc list-inside space-y-1">
                {selectedModule.pitfalls.map((p, idx) => (
                  <li key={idx} className="leading-tight">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                if (onSelectConcept) onSelectConcept(selectedModule.readTabConceptIndex);
                if (onSelectTab) onSelectTab('read');
              }}
              className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-heading flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <span>Study Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
