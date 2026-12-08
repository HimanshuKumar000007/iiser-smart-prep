'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  BatteryCharging,
  Layers,
  Zap,
  Activity,
  GitBranch,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';

export function FlowConceptNode({ data }: any) {
  const isRecallMode = data.mode === 'recall';

  return (
    <div
      className={`px-3 py-2.5 rounded-xl border transition-all duration-300 shadow-lg min-w-[165px] max-w-[205px] ${
        isRecallMode
          ? 'bg-[#080C1F]/90 border-dashed border-white/30'
          : 'bg-[#080C1F]/95 border-white/15 hover:border-white/40'
      }`}
      style={{
        borderColor: isRecallMode ? undefined : data.borderColor || 'rgba(255,255,255,0.15)',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-white/40 !w-2 !h-2" />

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-1">
          <span
            className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: data.accentBg || 'rgba(56, 189, 248, 0.15)',
              color: data.accentHex || '#38BDF8',
            }}
          >
            {data.hasFormula ? 'Law / Formula' : 'Concept'}
          </span>
          {data.hasTrap && (
            <span title="Exam Pitfall">
              <AlertTriangle className="w-3 h-3 text-rose-400" />
            </span>
          )}
        </div>

        <h4 className="text-xs font-bold text-white leading-snug font-heading">
          {data.title}
        </h4>

        {isRecallMode ? (
          <div className="h-4 bg-white/5 rounded border border-white/10 flex items-center justify-center">
            <span className="text-[9px] font-mono text-white/30">Hover / Click to Recall</span>
          </div>
        ) : (
          <p className="text-[10px] text-white/55 line-clamp-2 leading-tight">
            {data.shortCue}
          </p>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-white/40 !w-2 !h-2" />
    </div>
  );
}

const ICON_MAP: Record<string, any> = {
  layers: Layers,
  battery: BatteryCharging,
  zap: Zap,
  activity: Activity,
  branch: GitBranch,
  shield: ShieldAlert,
};

export function FlowModuleRootNode({ data }: any) {
  const Icon = ICON_MAP[data.iconName] || BatteryCharging;

  return (
    <div
      className={`px-4 py-3 rounded-2xl border-2 transition-all duration-300 shadow-2xl min-w-[215px] max-w-[260px] ${
        data.isSelected ? 'ring-2 ring-cyan-400 scale-105' : ''
      }`}
      style={{
        backgroundColor: '#050816',
        borderColor: data.accentHex || '#38BDF8',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-cyan-400 !w-2.5 !h-2.5" />

      <div className="flex items-start gap-2.5">
        <div
          className="p-2 rounded-xl border shrink-0"
          style={{
            backgroundColor: data.accentBg || 'rgba(56, 189, 248, 0.14)',
            borderColor: data.borderColor || 'rgba(56, 189, 248, 0.3)',
            color: data.accentHex || '#38BDF8',
          }}
        >
          <Icon className="w-4 h-4" />
        </div>
        <div className="space-y-0.5">
          <div className="text-[10px] font-mono text-white/40 uppercase font-bold tracking-wider">
            {data.moduleNumber || 'MODULE'}
          </div>
          <h3 className="text-sm font-bold text-white font-heading leading-tight">
            {data.title}
          </h3>
          <div className="text-[10px] text-white/50 font-mono">
            {data.conceptCount} Sub-concepts
          </div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-cyan-400 !w-2.5 !h-2.5" />
    </div>
  );
}
