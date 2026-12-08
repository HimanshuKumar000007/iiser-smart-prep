'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { LucideIcon } from 'lucide-react';
import {
  Zap,
  Activity,
  Layers,
  Gauge,
  Sliders,
  Scale,
  Compass,
  Magnet,
  Radio,
  RotateCw,
  GitBranch,
  Cpu,
  Sparkles,
  Waves,
  CircleDot,
  HelpCircle,
  FolderArchive,
  Workflow,
  Eye,
  Sun,
  Maximize2
} from 'lucide-react';

const NODE_ICONS: Record<string, LucideIcon> = {
  Zap,
  Activity,
  Layers,
  Gauge,
  Sliders,
  Scale,
  Compass,
  Magnet,
  Radio,
  RotateCw,
  GitBranch,
  Cpu,
  Sparkles,
  Waves,
  CircleDot,
  HelpCircle,
  FolderArchive,
  Workflow,
  Eye,
  Sun,
  Maximize2
};

export interface FlowConceptNodeData {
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
  isSelected: boolean;
  mode: 'explore' | 'quick' | 'recall';
}

export function FlowConceptNode({ data }: { data: FlowConceptNodeData }) {
  const isSelected = data.isSelected;
  const isRecall = data.mode === 'recall';
  const isQuick = data.mode === 'quick';

  return (
    <div
      className={`relative px-3.5 py-2.5 rounded-xl border transition-all duration-200 select-none cursor-pointer min-w-[170px] max-w-[210px] ${
        isSelected
          ? 'ring-2 ring-cyan-400/80 shadow-lg shadow-cyan-950/40 bg-[#0E1526]'
          : 'hover:border-slate-600/70 bg-[#0A0E1A]/95 shadow-md shadow-black/40'
      }`}
      style={{
        borderColor: isSelected ? '#06B6D4' : data.borderColor || '#1E293B'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-slate-900 !-top-1"
      />

      <div className="flex items-center justify-between gap-1.5 mb-1.5">
        <span
          className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border"
          style={{
            backgroundColor: data.accentBg || '#0F172A',
            color: data.textColor || '#06B6D4',
            borderColor: data.borderColor || '#1E293B'
          }}
        >
          {data.id.toUpperCase()}
        </span>

        <div className="flex items-center gap-1">
          {data.isHighYield && (
            <span
              className="text-[9px] px-1 py-0.2 rounded font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30"
              title="High Yield IISER Concept"
            >
              ★ HY
            </span>
          )}
          {data.hasTrap && (
            <span
              className="text-[9px] px-1 py-0.2 rounded font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30"
              title="Common Exam Trap"
            >
              TRAP
            </span>
          )}
        </div>
      </div>

      <div className="text-xs font-semibold text-slate-100 leading-tight mb-1 line-clamp-2">
        {data.title}
      </div>

      {!isQuick && (
        <div
          className={`text-[11px] leading-relaxed transition-all duration-150 ${
            isRecall
              ? 'filter blur-[3px] select-none text-slate-500 hover:blur-none'
              : 'text-slate-400'
          }`}
        >
          {data.shortCue}
        </div>
      )}

      {data.hasFormula && (
        <div className="mt-1.5 pt-1 border-t border-slate-800/80 flex items-center gap-1 text-[10px] text-cyan-400/90 font-mono">
          <span className="opacity-70">fx</span>
          <span className="truncate">Formula Vault</span>
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-slate-900 !-bottom-1"
      />
    </div>
  );
}

export interface FlowModuleRootNodeData {
  id: string;
  moduleNumber: string;
  title: string;
  streamTitle: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  conceptCount: number;
  isSelected: boolean;
}

export function FlowModuleRootNode({ data }: { data: FlowModuleRootNodeData }) {
  const Icon = NODE_ICONS[data.iconName] || CircleDot;
  const isSelected = data.isSelected;

  return (
    <div
      className={`relative px-4 py-3 rounded-2xl border transition-all duration-200 select-none cursor-pointer min-w-[210px] max-w-[250px] ${
        isSelected
          ? 'ring-2 ring-cyan-400/90 shadow-xl shadow-cyan-950/50 bg-[#10172A]'
          : 'hover:border-slate-600 bg-[#0B0F1C] shadow-lg shadow-black/50'
      }`}
      style={{
        borderColor: isSelected ? '#06B6D4' : data.borderColor || '#334155'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-amber-400 !border-2 !border-slate-900 !-top-1.5"
      />

      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center border shrink-0"
          style={{
            backgroundColor: data.accentBg,
            borderColor: data.borderColor,
            color: data.accentHex
          }}
        >
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block truncate">
            {data.streamTitle}
          </span>
          <span
            className="text-xs font-bold font-mono"
            style={{ color: data.accentHex }}
          >
            MODULE {data.moduleNumber}
          </span>
        </div>
      </div>

      <div className="text-sm font-bold text-slate-50 leading-snug mb-1">
        {data.title}
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1.5 border-t border-slate-800/80">
        <span className="font-mono text-[10px] text-slate-400">
          {data.conceptCount} Core Pillars
        </span>
        <span className="text-cyan-400 text-[10px] font-medium">Explore →</span>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-amber-400 !border-2 !border-slate-900 !-bottom-1.5"
      />
    </div>
  );
}
