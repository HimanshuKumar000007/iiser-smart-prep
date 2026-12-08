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
import { X, ArrowRight, Zap, Layers, Sparkles, Grid } from 'lucide-react';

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
          streamTitle: 'Stream A · Limits Theory & Transcendental Limits',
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
          streamTitle: 'Stream B · Continuity, IVT & Discontinuities',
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

    // Limits Stream A sequence: m1 -> m2 -> m3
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
      style: { stroke: '#3B82F6' }
    });

    // Cross-stream connection: m1 -> m4 (Limit Existence -> Continuity Criterion)
    edges.push({
      id: 'e-m1-m4',
      source: 'm1',
      target: 'm4',
      type: 'organicCurved',
      style: { stroke: '#A855F7', strokeDasharray: '5,5' }
    });

    // Continuity Stream B sequence: m4 -> m5 -> m6
    edges.push({
      id: 'e-m4-m5',
      source: 'm4',
      target: 'm5',
      type: 'organicCurved',
      style: { stroke: '#A855F7' }
    });
    edges.push({
      id: 'e-m4-m6',
      source: 'm4',
      target: 'm6',
      type: 'organicCurved',
      style: { stroke: '#F43F5E' }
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
          LIMITS &amp; CONTINUITY FLOW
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
              ? 'bg-cyan-500/20 text-cyan-300 font-bold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          Active Recall
        </button>
        <button
          onClick={() => setViewMode('quick')}
          className={`px-2 py-1 rounded font-mono cursor-pointer transition ${
            viewMode === 'quick'
              ? 'bg-cyan-500/20 text-cyan-300 font-bold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          Quick Formulas
        </button>
      </div>

      {/* Stream Labels overlay */}
      <div className="absolute top-16 left-6 z-10 pointer-events-none hidden md:block">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#080C1F]/80 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>Stream A: Limits Theory &amp; Transcendental Forms</span>
        </div>
      </div>
      <div className="absolute top-16 left-[620px] z-10 pointer-events-none hidden md:block">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#080C1F]/80 border border-purple-500/30 text-[11px] font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          <span>Stream B: Continuity, Theorems &amp; Discontinuities</span>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.5}
        attributionPosition="bottom-left"
        className="bg-[#050816]"
      >
        <Background color="#1e293b" gap={24} size={1} />
        <Controls className="bg-[#080C1F] border border-white/10 fill-white text-white rounded-lg" />
        <MiniMap
          nodeColor={(n) => {
            if (n.type === 'moduleRoot') return '#06B6D4';
            return '#334155';
          }}
          maskColor="rgba(5, 8, 22, 0.75)"
          className="bg-[#080C1F] border border-white/10 rounded-lg overflow-hidden"
        />
      </ReactFlow>

      {/* Slide-out Drawer for Module Inspection */}
      {activeDrawer && selectedModule && (
        <div className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-[#080C1F]/95 backdrop-blur-xl border-l border-white/10 p-6 z-20 overflow-y-auto shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-mono font-bold px-2 py-0.5 rounded border"
                  style={{
                    color: selectedModule.accentHex,
                    backgroundColor: selectedModule.accentBg,
                    borderColor: selectedModule.borderColor
                  }}
                >
                  MODULE {selectedModule.moduleNumber}
                </span>
                <span className="text-xs text-white/40 font-mono">
                  {selectedModule.difficulty}
                </span>
              </div>
              <button
                onClick={() => setActiveDrawer(false)}
                className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-lg font-bold text-white font-heading mt-4">
              {selectedModule.title}
            </h3>
            <p className="text-xs text-white/60 mt-1 leading-relaxed">
              {selectedModule.description}
            </p>

            {/* Key Formula */}
            <div className="mt-4 p-3 rounded-xl bg-[#050816] border border-white/10">
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block mb-1">
                Governing Master Formula
              </span>
              <div className="text-sm text-cyan-200 overflow-x-auto py-1">
                <InlineMath math={selectedModule.keyFormula} />
              </div>
            </div>

            {/* Core Principles */}
            <div className="mt-4 space-y-2">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">
                Foundational Principles
              </span>
              <ul className="space-y-1.5">
                {selectedModule.corePrinciples.map((cp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-white/70">
                    <span className="text-cyan-400 mt-0.5">•</span>
                    <span>{cp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* High Yield Sub-concepts */}
            <div className="mt-4 space-y-2">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">
                Sub-Concepts ({selectedModule.subConcepts.length})
              </span>
              <div className="space-y-1.5">
                {selectedModule.subConcepts.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-white/80"
                  >
                    <div className="font-semibold text-white/90">{sub.title}</div>
                    <div className="text-[11px] text-white/50 mt-0.5 font-mono">
                      {sub.shortCue}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Traps / Pitfalls */}
            {selectedModule.pitfalls && selectedModule.pitfalls.length > 0 && (
              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block mb-1">
                  Common IISER IAT Trap
                </span>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  {selectedModule.pitfalls[0]}
                </p>
              </div>
            )}
          </div>

          {/* Navigation Action Buttons */}
          <div className="pt-6 border-t border-white/10 mt-6 space-y-2">
            <button
              onClick={() => {
                if (onSelectConcept) {
                  onSelectConcept(selectedModule.readTabConceptIndex);
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition cursor-pointer"
            >
              <span>Read Detailed Module {selectedModule.moduleNumber}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
