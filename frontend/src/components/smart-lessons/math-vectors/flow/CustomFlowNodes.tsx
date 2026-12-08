'use client';

import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Zap, BookOpen, AlertTriangle, Sparkles } from 'lucide-react';

export interface ConceptNodeData {
  id: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield: boolean;
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  mode?: 'explore' | 'quick' | 'recall';
}

export interface ModuleRootNodeData {
  id: string;
  moduleNumber: string;
  title: string;
  streamTitle: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  conceptCount: number;
  isSelected?: boolean;
}

export function FlowConceptNode({ data }: NodeProps<any>) {
  const nodeData = data as ConceptNodeData;
  const isRecall = nodeData.mode === 'recall';

  return (
    <div
      className="group relative px-3 py-2 rounded-xl border backdrop-blur-md transition-all duration-200 cursor-pointer min-w-[190px] max-w-[230px] shadow-lg hover:shadow-cyan-500/10"
      style={{
        backgroundColor: '#080C1F',
        borderColor: nodeData.borderColor || 'rgba(255,255,255,0.1)'
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-cyan-400 !border-none"
      />

      <div className="flex items-start justify-between gap-1.5 mb-1">
        <span
          className="text-[10px] font-mono font-bold tracking-tight px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: nodeData.accentBg || 'rgba(6,182,212,0.1)',
            color: nodeData.textColor || '#06B6D4'
          }}
        >
          {nodeData.isHighYield ? 'HIGH YIELD' : 'CONCEPT'}
        </span>

        <div className="flex items-center gap-1">
          {nodeData.hasFormula && (
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" title="Key Formula" />
          )}
          {nodeData.hasTrap && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="IISER Trap" />
          )}
        </div>
      </div>

      <h4 className="text-xs font-semibold text-white/95 leading-snug line-clamp-2 font-heading">
        {nodeData.title}
      </h4>

      {!isRecall && (
        <p className="text-[11px] text-white/50 mt-1 leading-tight line-clamp-2">
          {nodeData.shortCue}
        </p>
      )}

      {isRecall && (
        <p className="text-[10px] text-cyan-300/60 mt-1 italic">
          Click to recall formula &amp; trap...
        </p>
      )}

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-cyan-400 !border-none"
      />
    </div>
  );
}

export function FlowModuleRootNode({ data }: NodeProps<any>) {
  const nodeData = data as ModuleRootNodeData;

  return (
    <div
      className={`relative px-4 py-3 rounded-2xl border transition-all duration-200 cursor-pointer min-w-[220px] max-w-[260px] shadow-2xl ${
        nodeData.isSelected ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-[#050816]' : ''
      }`}
      style={{
        backgroundColor: '#050816',
        borderColor: nodeData.borderColor || 'rgba(6,182,212,0.3)'
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2.5 !h-2.5 !bg-cyan-400 !border-none"
      />

      <div className="flex items-center justify-between mb-1.5">
        <span
          className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
          style={{
            color: nodeData.accentHex,
            backgroundColor: nodeData.accentBg,
            borderColor: nodeData.borderColor
          }}
        >
          {nodeData.moduleNumber}
        </span>
        <span className="text-[10px] text-white/40 font-mono">
          {nodeData.conceptCount} nodes
        </span>
      </div>

      <h3 className="text-sm font-bold text-white font-heading leading-tight mb-1">
        {nodeData.title}
      </h3>

      <div className="text-[10px] text-white/40 font-mono truncate">
        {nodeData.streamTitle}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2.5 !h-2.5 !bg-cyan-400 !border-none"
      />
    </div>
  );
}
