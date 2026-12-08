import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Sparkles, Zap, AlertTriangle, Layers, BookOpen } from 'lucide-react';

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
  mode: 'explore' | 'quick' | 'recall';
}

export const FlowConceptNode = memo(function FlowConceptNode({
  data,
  selected
}: NodeProps<any>) {
  const nodeData = data as ConceptNodeData;

  return (
    <div
      className={`relative px-3.5 py-2.5 rounded-xl border backdrop-blur-md transition-all duration-300 w-[220px] select-none ${
        selected
          ? 'ring-2 ring-cyan-400 border-transparent shadow-[0_0_20px_rgba(6,182,212,0.4)]'
          : 'hover:border-white/30 hover:shadow-lg'
      }`}
      style={{
        backgroundColor: nodeData.accentBg || 'rgba(8, 12, 31, 0.85)',
        borderColor: selected ? '#06B6D4' : nodeData.borderColor || 'rgba(255, 255, 255, 0.1)'
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-[#050816] !-left-1"
      />

      <div className="flex items-center justify-between gap-1.5 mb-1">
        <span
          className="text-[10px] font-mono font-bold tracking-wider uppercase truncate"
          style={{ color: nodeData.accentHex }}
        >
          {nodeData.title}
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {nodeData.isHighYield && (
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" title="High Yield" />
          )}
          {nodeData.hasTrap && (
            <span title="Contains Exam Trap" className="inline-flex">
              <AlertTriangle className="w-2.5 h-2.5 text-amber-400" />
            </span>
          )}
        </div>
      </div>

      <div className="text-[11px] text-white/70 font-sans leading-tight line-clamp-2">
        {nodeData.mode === 'recall' ? (
          <span className="italic text-white/40">Click to reveal formula...</span>
        ) : (
          nodeData.shortCue
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-[#050816] !-right-1"
      />
    </div>
  );
});

export const FlowModuleRootNode = memo(function FlowModuleRootNode({
  data,
  selected
}: NodeProps<any>) {
  return (
    <div
      className={`relative px-4 py-3 rounded-2xl border backdrop-blur-xl transition-all duration-300 w-[240px] select-none ${
        selected || data.isSelected
          ? 'ring-2 ring-cyan-400 border-transparent shadow-[0_0_25px_rgba(6,182,212,0.35)]'
          : 'hover:border-white/30 hover:shadow-xl'
      }`}
      style={{
        backgroundColor: '#080C1F',
        borderColor: selected || data.isSelected ? '#06B6D4' : data.borderColor || 'rgba(255, 255, 255, 0.15)'
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2.5 !h-2.5 !bg-cyan-400 !border-2 !border-[#050816] !-left-1.5"
      />

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border"
          style={{
            color: data.accentHex,
            backgroundColor: data.accentBg,
            borderColor: data.borderColor
          }}
        >
          {data.moduleNumber}
        </span>
        <span className="text-[10px] font-mono text-white/40">
          {data.conceptCount} topics
        </span>
      </div>

      <h4 className="text-xs font-bold text-white font-heading leading-tight line-clamp-2">
        {data.title}
      </h4>

      <p className="text-[10px] text-white/50 mt-1 line-clamp-1">
        {data.streamTitle}
      </p>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2.5 !h-2.5 !bg-cyan-400 !border-2 !border-[#050816] !-right-1.5"
      />
    </div>
  );
});
