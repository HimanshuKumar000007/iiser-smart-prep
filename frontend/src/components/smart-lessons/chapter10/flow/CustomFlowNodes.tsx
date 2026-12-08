'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { LucideIcon } from 'lucide-react';
import {
  Flame,
  Gauge,
  Wind,
  Maximize2,
  Sparkles,
  Droplets,
  Layers,
  Sun,
  TrendingDown,
  AlertTriangle
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Flame,
  Gauge,
  Wind,
  Maximize2,
  Sparkles,
  Droplets,
  Layers,
  Sun,
  TrendingDown
};

export interface ConceptNodeData {
  id: string;
  title: string;
  shortCue?: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield?: boolean;
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  isSelected: boolean;
  mode: 'explore' | 'quick' | 'recall';
  label?: string;
  [key: string]: unknown;
}

export function FlowConceptNode({ data }: { data: ConceptNodeData }) {
  const isSelected = data.isSelected;
  const isQuickHighlight = data.mode === 'quick' && data.isHighYield;

  return (
    <div
      className={`relative px-3 py-2 rounded-xl text-xs transition-colors duration-150 cursor-pointer min-w-[130px] max-w-[160px] text-center select-none ${
        isSelected
          ? 'bg-[#1C2230] text-white font-medium ring-1 ring-white/20 border border-white/20 shadow-lg'
          : isQuickHighlight
          ? 'bg-amber-500/10 text-amber-200 border border-amber-500/30'
          : 'bg-[#141824] text-slate-300 border border-white/[0.08] hover:border-white/20 hover:bg-[#1A2030]'
      }`}
      style={isSelected ? { borderColor: data.accentHex } : undefined}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !border !border-[#0B0D14] !rounded-full transition-colors"
        style={{ backgroundColor: isSelected ? data.accentHex : '#64748B' }}
      />

      <div className="flex flex-col items-center justify-center gap-1">
        <span className="font-medium text-xs leading-tight">
          {data.title}
        </span>
        {data.shortCue && (
          <span className="text-[10px] font-mono text-slate-400 truncate max-w-[145px]">
            {data.shortCue}
          </span>
        )}
        {(data.hasTrap || data.mode === 'recall') && (
          <div className="flex items-center gap-1 text-[10px] pt-0.5">
            {data.hasTrap && isSelected && (
              <span className="text-amber-400 inline-flex items-center gap-0.5" title="Exam trap alert">
                <AlertTriangle className="w-2.5 h-2.5" />
              </span>
            )}
            {data.mode === 'recall' && (
              <span className="font-mono text-emerald-400 font-bold px-1 rounded bg-emerald-500/15 border border-emerald-500/20 text-[9px]">
                ?
              </span>
            )}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-slate-500 !border-none"
      />
    </div>
  );
}

export interface ModuleRootNodeData {
  title: string;
  moduleNumber: number;
  iconName: string;
  accentHex: string;
  conceptCue?: string;
  [key: string]: unknown;
}

export function FlowModuleRootNode({ data }: { data: ModuleRootNodeData }) {
  const Icon = ICONS[data.iconName] || Flame;

  return (
    <div
      className="px-4 py-2.5 rounded-xl bg-[#10131C] border border-white/[0.12] shadow-sm text-center min-w-[160px] max-w-[190px] select-none"
      style={{ borderTopColor: data.accentHex, borderTopWidth: '3px' }}
    >
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !border-none" />

      <div className="flex items-center justify-center gap-2 mb-1">
        <div
          className="w-5 h-5 rounded-md flex items-center justify-center text-white"
          style={{ backgroundColor: data.accentHex }}
        >
          <Icon className="w-3 h-3 text-slate-950 stroke-[2.5]" />
        </div>
        <span className="text-[11px] font-mono uppercase font-bold text-slate-300">
          M{data.moduleNumber}
        </span>
      </div>

      <h4 className="font-bold text-xs text-white leading-tight font-heading">
        {data.title}
      </h4>

      {data.conceptCue && (
        <p className="text-[10px] text-slate-400 line-clamp-2 mt-1 leading-snug">
          {data.conceptCue}
        </p>
      )}

      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !border-none" />
    </div>
  );
}

export default {
  conceptNode: FlowConceptNode,
  moduleRootNode: FlowModuleRootNode
};
