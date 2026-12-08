'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { LucideIcon } from 'lucide-react';
import {
  Zap,
  Shield,
  Scale,
  Layers,
  Activity,
  Compass,
  Maximize2,
  RotateCw,
  Globe,
  Sparkles,
  Waves,
  Radio,
  CircleDot,
  Magnet,
  Sliders,
  Gauge,
  BatteryCharging,
  Network,
  Cpu,
  HelpCircle,
  FolderArchive,
  Workflow
} from 'lucide-react';

const NODE_ICONS: Record<string, LucideIcon> = {
  Zap,
  Shield,
  Scale,
  Layers,
  Activity,
  Compass,
  Maximize2,
  RotateCw,
  Globe,
  Sparkles,
  Waves,
  Radio,
  CircleDot,
  Magnet,
  Sliders,
  Gauge,
  BatteryCharging,
  Network,
  Cpu,
  HelpCircle,
  FolderArchive,
  Workflow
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
          ? 'bg-[#141A28] border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105'
          : isQuick && data.isHighYield
          ? 'bg-[#131724] border-amber-500/50 shadow-md shadow-amber-500/10'
          : 'bg-[#0E111A] border-white/10 hover:border-white/25 hover:bg-[#121622]'
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-cyan-400 !border-none"
      />

      <div className="flex items-start justify-between gap-1.5 mb-1">
        <h4 className="text-xs font-semibold text-white tracking-tight leading-snug line-clamp-2">
          {data.title}
        </h4>
        {data.hasTrap && (
          <span
            className="px-1 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[9px] font-mono font-bold shrink-0"
            title="Exam trap alert"
          >
            TRAP
          </span>
        )}
      </div>

      {data.shortCue && !isRecall && (
        <p className="text-[10px] text-slate-400 line-clamp-1 leading-normal font-sans">
          {data.shortCue}
        </p>
      )}

      {isRecall && (
        <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Tap to recall</span>
        </div>
      )}

      <div className="mt-1.5 flex items-center justify-between text-[9.5px] font-mono text-slate-400 border-t border-white/5 pt-1">
        <span style={{ color: data.accentHex }}>
          {data.isHighYield ? '★ High Yield' : 'Core'}
        </span>
        {data.hasFormula && (
          <span className="text-slate-400 bg-white/5 px-1 rounded">f(x)</span>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-cyan-400 !border-none"
      />
    </div>
  );
}

export interface FlowModuleRootNodeData {
  title: string;
  moduleNumber: number;
  iconName: string;
  accentHex: string;
  conceptCue: string;
}

export function FlowModuleRootNode({ data }: { data: FlowModuleRootNodeData }) {
  const Icon = NODE_ICONS[data.iconName] || Zap;

  return (
    <div
      className="px-4 py-3 rounded-2xl bg-[#121622] border-2 shadow-md min-w-[210px] max-w-[250px] select-none text-left"
      style={{ borderColor: data.accentHex }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !border-none"
        style={{ backgroundColor: data.accentHex }}
      />

      <div className="flex items-center gap-2 mb-1.5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${data.accentHex}20` }}
        >
          <Icon className="w-4 h-4" style={{ color: data.accentHex }} />
        </div>
        <div>
          <span className="text-[9.5px] font-mono uppercase tracking-wider text-slate-400 block leading-tight">
            Module {String(data.moduleNumber).padStart(2, '0')}
          </span>
          <h3 className="text-xs font-bold text-white tracking-tight leading-snug truncate">
            {data.title}
          </h3>
        </div>
      </div>

      <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
        {data.conceptCue}
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !border-none"
        style={{ backgroundColor: data.accentHex }}
      />
    </div>
  );
}

export default {
  FlowConceptNode,
  FlowModuleRootNode
};
