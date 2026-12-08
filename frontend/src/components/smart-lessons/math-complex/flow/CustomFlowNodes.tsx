import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { InlineMath } from '../ConceptMapVisuals';
import {
  Layers,
  Sparkles,
  AlertTriangle,
  Zap,
  HelpCircle,
  Eye,
  Sliders,
  Activity,
  ArrowRight
} from 'lucide-react';

interface ConceptNodeData {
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
  isSelected?: boolean;
  mode?: 'explore' | 'quick' | 'recall';
}

interface ModuleRootNodeData {
  id: string;
  moduleNumber: string;
  title: string;
  streamTitle: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  conceptCount: number;
  isSelected?: boolean;
}

export function FlowConceptNode({ data }: NodeProps<any>) {
  const nodeData = data as ConceptNodeData;
  const isSelected = !!nodeData.isSelected;
  const mode = nodeData.mode || 'explore';

  return (
    <div
      className={`relative px-3.5 py-2.5 rounded-xl border backdrop-blur-md transition-all duration-200 cursor-pointer select-none min-w-[180px] max-w-[220px] shadow-lg ${
        isSelected
          ? 'ring-2 ring-purple-400 border-purple-400 bg-[#0F172A]'
          : 'hover:border-white/40 bg-[#080C1F]/90'
      }`}
      style={{
        borderColor: isSelected ? '#A855F7' : nodeData.borderColor || 'rgba(255,255,255,0.1)'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 rounded-full border border-white/40 bg-purple-400"
      />

      <div className="flex items-center justify-between gap-1.5 mb-1">
        <span
          className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: nodeData.accentBg || 'rgba(168,85,247,0.15)',
            color: nodeData.textColor || '#A855F7'
          }}
        >
          {nodeData.isHighYield ? 'HIGH YIELD' : 'CONCEPT'}
        </span>
        <div className="flex items-center gap-1">
          {nodeData.hasFormula && (
            <span title="Contains Formula" className="text-amber-400 text-[10px]">
              <Sparkles className="w-3 h-3" />
            </span>
          )}
          {nodeData.hasTrap && (
            <span title="Contains Exam Trap" className="text-rose-400 text-[10px]">
              <AlertTriangle className="w-3 h-3" />
            </span>
          )}
        </div>
      </div>

      <h5 className="text-xs font-bold text-white leading-tight font-heading mb-1">
        {nodeData.title}
      </h5>

      {mode === 'recall' ? (
        <p className="text-[10px] text-purple-300/80 italic font-mono flex items-center gap-1">
          <HelpCircle className="w-2.5 h-2.5" />
          Click to recall formula & trap
        </p>
      ) : (
        <p className="text-[10px] text-white/60 line-clamp-2 leading-relaxed">
          {nodeData.shortCue}
        </p>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 rounded-full border border-white/40 bg-purple-400"
      />
    </div>
  );
}

export function FlowModuleRootNode({ data }: NodeProps<any>) {
  const nodeData = data as ModuleRootNodeData;
  const isSelected = !!nodeData.isSelected;

  return (
    <div
      className={`relative px-4 py-3 rounded-2xl border-2 backdrop-blur-md transition-all duration-200 cursor-pointer select-none min-w-[210px] max-w-[250px] shadow-xl ${
        isSelected
          ? 'ring-2 ring-emerald-400 border-emerald-400 bg-[#0F172A]'
          : 'hover:border-white/50 bg-[#0B1120]'
      }`}
      style={{
        borderColor: isSelected ? '#34D399' : nodeData.borderColor || '#A855F7'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2.5 h-2.5 rounded-full border border-white bg-emerald-400"
      />

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[10px] font-mono font-bold tracking-widest text-white/50">
          {nodeData.moduleNumber}
        </span>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold"
          style={{
            backgroundColor: nodeData.accentBg,
            color: nodeData.accentHex
          }}
        >
          {nodeData.conceptCount} nodes
        </span>
      </div>

      <h4 className="text-sm font-bold text-white font-heading leading-tight mb-1">
        {nodeData.title}
      </h4>

      <p className="text-[10px] text-white/50 truncate font-mono">
        {nodeData.streamTitle}
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2.5 h-2.5 rounded-full border border-white bg-emerald-400"
      />
    </div>
  );
}
